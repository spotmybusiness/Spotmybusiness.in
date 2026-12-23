"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { X, Send, Loader2, ArrowUpRight, Sparkles, RotateCcw } from "lucide-react";
import {
  isSafeInternalTarget,
  normalizePathname,
  splitTarget,
  type ChatAction,
  type ChatHistoryTurn,
  type ChatResponsePayload,
} from "@/lib/chatbot/schema";

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: ChatAction;
  target?: string | null;
}

const STARTER_PROMPTS = [
  "What services do you offer?",
  "Do you have fixed pricing?",
  "What are your business hours?",
  "How can I contact you?",
];

const WELCOME_MESSAGE: MessageItem = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the official Spot My Business assistant. Ask me about our services, process, FAQs, locations, or contact details and I'll point you right to the relevant section.",
  action: "none",
  target: null,
};

function scrollToHashElement(hash: string) {
  const el = document.getElementById(hash);
  if (!el) return false;

  if (el instanceof HTMLDetailsElement) {
    el.open = true;
  }

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  el.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });

  // Brief subtle bronze ring highlight so the visitor sees the destination section
  el.classList.add("ring-2", "ring-light-bronze/70", "ring-offset-4", "ring-offset-primary-bg");
  window.setTimeout(() => {
    el.classList.remove("ring-2", "ring-light-bronze/70", "ring-offset-4", "ring-offset-primary-bg");
  }, 1800);

  return true;
}

export default function ChatbotWidget({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [messages, setMessages] = useState<MessageItem[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const pendingHashRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);

  const createMessageId = (prefix: string) => {
    nextIdRef.current += 1;
    return `${prefix}-${nextIdRef.current}`;
  };

  // Focus input when dialog opens
  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  // Escape key closes panel
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Keep latest message scrolled into view inside the chat body
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  // After cross-page navigation completes, scroll to the queued #section-id
  useEffect(() => {
    const hash = pendingHashRef.current;
    if (!hash) return;

    let attempts = 0;
    const maxAttempts = 12;

    const tryScroll = () => {
      attempts += 1;
      if (scrollToHashElement(hash) || attempts >= maxAttempts) {
        pendingHashRef.current = null;
        return;
      }
      window.setTimeout(tryScroll, 120);
    };

    const initialTimer = window.setTimeout(tryScroll, 100);
    return () => window.clearTimeout(initialTimer);
  }, [pathname]);

  const executeNavigation = useCallback(
    (action: ChatAction, target: string | null) => {
      if (!target || action === "none" || !isSafeInternalTarget(target)) return;

      const { pathname: targetPath, hash } = splitTarget(target);
      const current = normalizePathname(pathname);

      if (targetPath === current && hash) {
        scrollToHashElement(hash);
        if (typeof window !== "undefined" && window.innerWidth < 640) {
          onClose();
        }
        return;
      }

      if (targetPath !== current) {
        if (hash) {
          pendingHashRef.current = hash;
        }
        router.push(target, { scroll: !hash });
        if (typeof window !== "undefined" && window.innerWidth < 640) {
          onClose();
        }
      }
    },
    [pathname, router, onClose]
  );

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: MessageItem = {
      id: createMessageId("user"),
      role: "user",
      content: trimmed,
    };

    const history: ChatHistoryTurn[] = messages
      .filter((msg) => msg.id !== "welcome")
      .slice(-6)
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          currentPath: normalizePathname(pathname),
          history,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | Partial<ChatResponsePayload>
        | null;

      const replyText =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "I couldn't retrieve an answer right now. Please visit our contact section or message us on WhatsApp at +91 9007960333.";

      const action: ChatAction =
        data?.action === "scroll" || data?.action === "navigate" || data?.action === "none"
          ? data.action
          : "none";

      const target =
        typeof data?.target === "string" && isSafeInternalTarget(data.target)
          ? data.target
          : null;

      const assistantMsg: MessageItem = {
        id: createMessageId("bot"),
        role: "assistant",
        content: replyText,
        action,
        target,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (response.ok && target && action !== "none") {
        // Give the visitor a brief moment to see the reply before scrolling/navigating
        window.setTimeout(() => {
          executeNavigation(action, target);
        }, 350);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId("err"),
          role: "assistant",
          content:
            "Something went wrong reaching our assistant. Please check our contact section or reach us directly on WhatsApp at +91 9007960333.",
          action: "navigate",
          target: "/contact#contact",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInputValue("");
    inputRef.current?.focus();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Spot My Business AI Assistant"
      className="fixed right-4 md:right-24 lg:right-28 bottom-24 sm:bottom-6 md:bottom-8 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[min(560px,calc(100dvh-7.5rem))] flex flex-col rounded-2xl border border-bronze/40 bg-primary-bg/95 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.65)] overflow-hidden print:hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-border-color bg-secondary-bg/90">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-bronze/50 bg-primary-bg flex items-center justify-center shrink-0">
            <Image
              src="/assets/logo.png"
              alt="Spot My Business Logo"
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-heading truncate">
                SMB Assistant
              </p>
              <Sparkles className="w-3 h-3 text-light-bronze shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset conversation"
            title="Reset conversation"
            className="p-2 rounded-lg text-gray-text hover:text-heading hover:bg-primary-bg/60 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="p-2 rounded-lg text-gray-text hover:text-heading hover:bg-primary-bg/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 text-xs leading-relaxed"
      >
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          const canJump = Boolean(msg.target && isSafeInternalTarget(msg.target) && msg.action !== "none");

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap break-words ${
                  isUser
                    ? "bg-gradient-to-r from-bronze to-light-bronze text-white rounded-br-sm font-medium"
                    : "bg-secondary-bg border border-border-color text-white-text rounded-bl-sm"
                }`}
              >
                {msg.content}
              </div>

              {!isUser && canJump && msg.target && (
                <button
                  type="button"
                  onClick={() => executeNavigation(msg.action === "scroll" ? "scroll" : "navigate", msg.target ?? null)}
                  className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-bronze/40 bg-bronze/10 px-2.5 py-1 text-[10px] font-heading font-semibold uppercase tracking-[0.12em] text-light-bronze hover:border-light-bronze hover:bg-bronze/20 transition-colors cursor-pointer"
                >
                  <span>
                    {msg.action === "scroll" ? "Jump to section" : "Open page"}: {msg.target}
                  </span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
          );
        })}

        {messages.length === 1 && !isLoading && (
          <div className="pt-1 flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                className="rounded-full border border-border-color bg-secondary-bg/80 px-3 py-1.5 text-[11px] text-gray-text hover:text-heading hover:border-bronze/50 transition-colors cursor-pointer text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="flex items-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border-color bg-secondary-bg px-3.5 py-2.5 text-gray-text">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-light-bronze" aria-hidden="true" />
              <span>Checking website info…</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="p-3 border-t border-border-color bg-secondary-bg/70 flex items-center gap-2"
      >
        <label htmlFor="smb-chat-input" className="sr-only">
          Ask a question about Spot My Business
        </label>
        <input
          ref={inputRef}
          id="smb-chat-input"
          name="smb-chat-query"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about services, hours, FAQs..."
          maxLength={600}
          disabled={isLoading}
          autoComplete="off"
          autoCorrect="on"
          autoCapitalize="sentences"
          spellCheck={true}
          aria-autocomplete="none"
          className="flex-1 min-w-0 rounded-xl border border-border-color bg-primary-bg px-3.5 py-2.5 text-xs text-heading placeholder:text-gray-text/50 focus:outline-none focus:border-light-bronze disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          aria-label="Send message"
          className="w-10 h-10 rounded-xl bg-gradient-to-r from-bronze to-light-bronze text-white flex items-center justify-center shrink-0 hover:shadow-md hover:shadow-bronze/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
