"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Send, X } from "lucide-react";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import type { ChatActionLink } from "@/lib/chatbot-kb";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ChatActionLink[];
}

const INITIAL_SUGGESTIONS = [
  "What is ORoX?",
  "Does it work offline?",
  "Price & colors?",
  "How can I contact you?",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the ORoX Assistant. Ask me anything about ORoX Robotics, our v1 desk companion, offline mode, pricing, shipping, or how to reach us.",
};

function MiniRobotBadge() {
  return (
    <span className="relative inline-flex h-6 w-7 items-center justify-center rounded-[8px] bg-[#F3F3F0] p-[2.5px] shrink-0">
      <span className="flex h-full w-full items-center justify-center gap-[3.5px] rounded-[5.5px] bg-[#0A0A0B]">
        <span className="h-[6px] w-[3px] rounded-full bg-[#26E0C7]" />
        <span className="h-[6px] w-[3px] rounded-full bg-[#26E0C7]" />
      </span>
    </span>
  );
}

export function OroxChatbot() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    WELCOME_MESSAGE,
  ]);
  const [suggestions, setSuggestions] = React.useState<string[]>(
    INITIAL_SUGGESTIONS
  );
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open || !listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open, busy]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setBusy(true);

    try {
      const history = nextMessages
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
      });
      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.ok
          ? data.reply
          : data.error || "Sorry, I couldn't process that right now.",
        links: Array.isArray(data.links) ? data.links : undefined,
      };
      setMessages((prev) => [...prev, botMsg]);
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            "Network error. You can also reach our team directly at oroxrobot@gmail.com.",
          links: [{ label: "Contact Us", href: "/contact" }],
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function handleReset() {
    setMessages([WELCOME_MESSAGE]);
    setSuggestions(INITIAL_SUGGESTIONS);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="ORoX Assistant Chat"
          className="flex h-[min(500px,calc(100vh-110px))] w-[min(380px,calc(100vw-28px))] flex-col overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.12)] bg-[#121214]/95 shadow-2xl backdrop-blur-md"
        >
          <header className="flex items-center justify-between border-b border-[rgba(255,255,255,0.09)] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <MiniRobotBadge />
              <div>
                <h2 className="text-sm font-semibold text-[#F3F3F0] leading-tight">
                  ORoX Assistant
                </h2>
                <p className="text-[11px] text-[#26E0C7]">
                  Online · Company &amp; Product Q&amp;A
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B8B92] hover:bg-white/5 hover:text-[#F3F3F0] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B8B92] hover:bg-white/5 hover:text-[#F3F3F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[13px]"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#FF5B2E] text-white rounded-br-sm"
                      : "border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] text-[#F3F3F0] rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>

                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.links.map((lnk) =>
                      lnk.href.startsWith("mailto:") ? (
                        <a
                          key={lnk.href}
                          href={lnk.href}
                          className="inline-flex items-center gap-1 rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-2.5 py-1 text-[11px] text-[#26E0C7] hover:bg-[#26E0C7]/20 transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-2.5 py-1 text-[11px] text-[#26E0C7] hover:bg-[#26E0C7]/20 transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {busy && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] px-4 py-2.5">
                  <NewtonsCradleLoader size={18} color="#26E0C7" label="Thinking" />
                </div>
              </div>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="flex gap-1.5 overflow-x-auto border-t border-[rgba(255,255,255,0.06)] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  disabled={busy}
                  className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] px-2.5 py-1 text-[11px] text-[#8B8B92] hover:border-[#26E0C7]/40 hover:text-[#F3F3F0] transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ORoX..."
              aria-label="Ask ORoX Assistant"
              className="flex-1 bg-transparent px-2 text-xs text-[#F3F3F0] placeholder:text-[#6E6E76] outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5B2E] text-white hover:bg-[#ff7448] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close ORoX Assistant" : "Open ORoX Assistant"}
        className="v4-btn inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#17171a]/90 px-4 py-2.5 text-xs font-medium text-[#F3F3F0] shadow-lg backdrop-blur-md hover:border-[#26E0C7]/50 transition-colors cursor-pointer"
      >
        <MiniRobotBadge />
        <span className="hidden sm:inline">
          {open ? "Close chat" : "Ask ORoX"}
        </span>
      </button>
    </div>
  );
}
