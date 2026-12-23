import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  CHAT_RESPONSE_JSON_SCHEMA,
  normalizePathname,
  validateAndNormalizeChatResponse,
  type ChatHistoryTurn,
  type ChatRequestBody,
} from "@/lib/chatbot/schema";
import { getChatbotKnowledge } from "@/lib/chatbot/knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RateLimitRecord {
  count: number;
  expiresAt: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();

function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const vercelForwarded = request.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (vercelForwarded) return vercelForwarded;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }

  return "127.0.0.1";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 20;

  if (rateLimitMap.size > 500) {
    for (const [key, record] of rateLimitMap.entries()) {
      if (now > record.expiresAt) {
        rateLimitMap.delete(key);
      }
    }
  }

  const record = rateLimitMap.get(ip);
  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + windowMs });
    return false;
  }

  if (record.count >= maxRequests) {
    return true;
  }

  record.count += 1;
  return false;
}

function sanitizeHistory(history: unknown): ChatHistoryTurn[] {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-6)
    .filter(
      (item): item is ChatHistoryTurn =>
        Boolean(item) &&
        typeof item === "object" &&
        ((item as ChatHistoryTurn).role === "user" ||
          (item as ChatHistoryTurn).role === "assistant") &&
        typeof (item as ChatHistoryTurn).content === "string" &&
        (item as ChatHistoryTurn).content.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, 600),
    }));
}

export async function POST(request: Request) {
  try {
    // 1. Enforce max request size (16 KB)
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > 16 * 1024) {
      return NextResponse.json(
        {
          reply: "Your message is too long. Please keep questions concise and try again.",
          action: "none",
          target: null,
        },
        { status: 413 }
      );
    }

    // 2. Rate limiting
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          reply:
            "You have sent several messages in a short time. Please try again in a few minutes, or message us directly on WhatsApp at +91 9007960333.",
          action: "navigate",
          target: "/contact#contact",
        },
        { status: 429 }
      );
    }

    // 3. Parse and validate body
    const body = (await request.json().catch(() => null)) as ChatRequestBody | null;
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message || message.length < 1) {
      return NextResponse.json(
        {
          reply: "Please enter a question about Spot My Business.",
          action: "none",
          target: null,
        },
        { status: 400 }
      );
    }

    if (message.length > 600) {
      return NextResponse.json(
        {
          reply: "Please keep your question under 600 characters.",
          action: "none",
          target: null,
        },
        { status: 400 }
      );
    }

    const currentPath = normalizePathname(body?.currentPath);
    const history = sanitizeHistory(body?.history);

    // 4. Verify server-only Gemini API key
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      console.warn(
        "[OPERATOR_WARNING] GEMINI_API_KEY is not configured. /api/chat returning fallback response."
      );
      return NextResponse.json(
        {
          reply:
            "Our AI assistant is temporarily unavailable. Please reach out via our contact section, call +91 9007960333, or message us on WhatsApp.",
          action: currentPath === "/contact" ? "scroll" : "navigate",
          target: "/contact#contact",
        },
        { status: 503 }
      );
    }

    const { systemInstruction, allowedTargetSet } = getChatbotKnowledge();
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

    const conversationContext = history.length
      ? `Recent conversation:\n${history
          .map((turn) => `${turn.role === "user" ? "User" : "Assistant"}: ${turn.content}`)
          .join("\n")}\n\n`
      : "";

    const promptInput = `Current page path: ${currentPath}\n\n${conversationContext}User question: ${message}`;

    const client = new GoogleGenAI({ apiKey });

    // 5. Call Gemini Interactions API with timeout and structured JSON output
    const apiPromise = client.interactions.create({
      model,
      system_instruction: systemInstruction,
      input: promptInput,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: CHAT_RESPONSE_JSON_SCHEMA,
      },
    });

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error("GEMINI_TIMEOUT")), 25000);
    });

    const interaction = await Promise.race([apiPromise, timeoutPromise]).finally(() => {
      if (timeoutId) clearTimeout(timeoutId);
    });
    const rawText = interaction.output_text;

    if (!rawText) {
      throw new Error("EMPTY_MODEL_OUTPUT");
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      throw new Error("INVALID_JSON_OUTPUT");
    }

    const validated = validateAndNormalizeChatResponse(
      parsedJson,
      allowedTargetSet,
      currentPath
    );

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    const label = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    console.error(`[CHAT_API_ERROR] ${label}`);

    return NextResponse.json(
      {
        reply:
          "I couldn't process that right now. Please visit our contact section or reach us on WhatsApp at +91 9007960333.",
        action: "navigate",
        target: "/contact#contact",
      },
      { status: 500 }
    );
  }
}
