export type ChatAction = "none" | "scroll" | "navigate";

export interface ChatResponsePayload {
  reply: string;
  action: ChatAction;
  target: string | null;
}

export interface ChatHistoryTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequestBody {
  message?: string;
  currentPath?: string;
  history?: ChatHistoryTurn[];
}

export interface NavigationTargetEntry {
  target: string;
  description: string;
}

export const CHAT_RESPONSE_JSON_SCHEMA = {
  type: "object",
  properties: {
    reply: {
      type: "string",
      description:
        "Short, helpful answer written strictly from the provided Spot My Business website content. Plain text only.",
    },
    action: {
      type: "string",
      enum: ["none", "scroll", "navigate"],
      description:
        "Use 'scroll' if the target is a #section on the user's current page, 'navigate' if the target is on a different page, or 'none' if no navigation is needed.",
    },
    target: {
      type: ["string", "null"],
      description:
        "Exact allowed path or path#section-id from the target allowlist, or null when action is 'none'.",
    },
  },
  required: ["reply", "action", "target"],
  additionalProperties: false,
} as const;

export function normalizePathname(path: string | undefined | null): string {
  if (!path || typeof path !== "string") return "/";
  const clean = path.split("?")[0]?.split("#")[0]?.trim() || "/";
  if (!clean.startsWith("/") || clean.startsWith("//")) return "/";
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean;
}

export function splitTarget(target: string): { pathname: string; hash: string | null } {
  const [rawPath, rawHash] = target.split("#");
  return {
    pathname: normalizePathname(rawPath),
    hash: rawHash && rawHash.trim() ? rawHash.trim() : null,
  };
}

export function isSafeInternalTarget(target: string): boolean {
  if (!target.startsWith("/") || target.startsWith("//")) return false;
  if (/[:\\<>\s]/.test(target)) return false;
  return /^\/[a-z0-9\-/]*(?:#[a-z0-9\-]+)?$/i.test(target);
}

export function validateAndNormalizeChatResponse(
  raw: unknown,
  allowedTargets: Set<string>,
  currentPath: string
): ChatResponsePayload {
  const fallback: ChatResponsePayload = {
    reply:
      "I do not have that information from the website right now. Please visit our contact section or message us on WhatsApp at +91 9007960333 so our team can help you directly.",
    action: "navigate",
    target: normalizePathname(currentPath) === "/contact" ? "#contact" : "/contact#contact",
  };

  if (fallback.target === "#contact") {
    fallback.action = "scroll";
    fallback.target = "/contact#contact";
  }

  if (!raw || typeof raw !== "object") {
    return fallback;
  }

  const candidate = raw as Record<string, unknown>;
  const reply =
    typeof candidate.reply === "string" && candidate.reply.trim().length > 0
      ? candidate.reply.trim()
      : "";

  if (!reply) {
    return fallback;
  }

  const rawAction = candidate.action;
  const action: ChatAction =
    rawAction === "none" || rawAction === "scroll" || rawAction === "navigate"
      ? rawAction
      : "none";

  const rawTarget =
    typeof candidate.target === "string" && candidate.target.trim().length > 0
      ? candidate.target.trim()
      : null;

  if (action === "none" || !rawTarget) {
    return { reply, action: "none", target: null };
  }

  // Strictly enforce allowlist and safe internal URL pattern
  if (!isSafeInternalTarget(rawTarget) || !allowedTargets.has(rawTarget)) {
    return { reply, action: "none", target: null };
  }

  const normalizedCurrent = normalizePathname(currentPath);
  const { pathname, hash } = splitTarget(rawTarget);

  if (pathname === normalizedCurrent) {
    if (hash) {
      return { reply, action: "scroll", target: `${pathname}#${hash}` };
    }
    return { reply, action: "none", target: null };
  }

  return { reply, action: "navigate", target: rawTarget };
}
