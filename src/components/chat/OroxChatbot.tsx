"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Send, Sparkles, X } from "lucide-react";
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

function MiniRobotBadge({ thinking = false }: { thinking?: boolean }) {
  return (
    <span className="relative inline-flex h-7 w-9 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#3b3b3f] to-[#232326] p-[2.5px] shadow-[0_2px_10px_rgba(255,115,0,0.28)] shrink-0">
      <span className="absolute -left-[2.5px] top-1/2 h-3.5 w-[3px] -translate-y-1/2 rounded-full bg-[#ff7300]" />
      <span className="absolute -right-[2.5px] top-1/2 h-3.5 w-[3px] -translate-y-1/2 rounded-full bg-[#ff7300]" />
      <span className="flex h-full w-full items-center justify-center gap-[3px] rounded-[7px] border-[1.5px] border-[#ff7300] bg-[#0D0D0F] shadow-inner">
        <span
          className={`h-[6px] w-[6px] rounded-[2px] bg-[#ff7b00] shadow-[0_0_6px_#ff7b00] ${
            thinking ? "animate-pulse" : "orox-eye-blink"
          }`}
        />
        <span
          className={`h-[6px] w-[6px] rounded-[2px] bg-[#ff7b00] shadow-[0_0_6px_#ff7b00] ${
            thinking ? "animate-pulse" : "orox-eye-blink"
          }`}
          style={thinking ? { animationDelay: "180ms" } : undefined}
        />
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
  const [resetSpin, setResetSpin] = React.useState(0);
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open || !listRef.current) return;
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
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
    setResetSpin((s) => s - 360);
    setMessages([WELCOME_MESSAGE]);
    setSuggestions(INITIAL_SUGGESTIONS);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            key="orox-chat-panel"
            aria-label="ORoX Assistant Chat"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            style={{ transformOrigin: "bottom right" }}
            className="flex h-[min(530px,calc(100vh-110px))] w-[min(390px,calc(100vw-28px))] flex-col overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.14)] bg-[#121214]/95 shadow-[0_24px_64px_rgba(0,0,0,0.55),0_0_0_1px_rgba(38,224,199,0.08)] backdrop-blur-xl"
          >
            <header className="relative flex items-center justify-between border-b border-[rgba(255,255,255,0.09)] bg-gradient-to-r from-[#26E0C7]/[0.08] via-transparent to-[#FF5B2E]/[0.06] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <MiniRobotBadge thinking={busy} />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-sm font-semibold text-[#F3F3F0] leading-tight tracking-tight">
                      ORoX Assistant
                    </h2>
                    <Sparkles className="h-3 w-3 text-[#26E0C7]/80" />
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#26E0C7]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#26E0C7] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#26E0C7]" />
                    </span>
                    <span>Online · Company &amp; Product Q&amp;A</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  type="button"
                  onClick={handleReset}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B8B92] hover:bg-white/10 hover:text-[#F3F3F0] transition-colors cursor-pointer"
                >
                  <motion.span
                    animate={{ rotate: resetSpin }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="inline-flex"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </motion.span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setOpen(false)}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close chat"
                  title="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B8B92] hover:bg-white/10 hover:text-[#F3F3F0] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </header>

            <div
              ref={listRef}
              className="chat-scrollbar flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-[13px]"
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 26 }}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-[#FF5B2E] to-[#e9471b] text-white shadow-[0_6px_18px_rgba(255,91,46,0.28)]"
                        : "rounded-bl-sm border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B]/95 text-[#F3F3F0] shadow-[0_4px_14px_rgba(0,0,0,0.22)]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.links && m.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.links.map((lnk) =>
                        lnk.href.startsWith("mailto:") ? (
                          <motion.a
                            key={lnk.href}
                            href={lnk.href}
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-2.5 py-1 text-[11px] font-medium text-[#26E0C7] hover:border-[#26E0C7]/60 hover:bg-[#26E0C7]/20 transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </motion.a>
                        ) : (
                          <motion.div
                            key={lnk.href}
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.96 }}
                          >
                            <Link
                              href={lnk.href}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-2.5 py-1 text-[11px] font-medium text-[#26E0C7] hover:border-[#26E0C7]/60 hover:bg-[#26E0C7]/20 transition-colors"
                            >
                              <span>{lnk.label}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          </motion.div>
                        )
                      )}
                    </div>
                  )}
                </motion.div>
              ))}

              {busy && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start"
                >
                  <div className="rounded-2xl rounded-bl-sm border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B]/95 px-4 py-2.5">
                    <NewtonsCradleLoader size={18} color="#26E0C7" label="Thinking" />
                  </div>
                </motion.div>
              )}
            </div>

            {suggestions.length > 0 && (
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-[rgba(255,255,255,0.07)] px-3 py-2.5">
                {suggestions.map((s) => (
                  <motion.button
                    key={s}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sendMessage(s)}
                    disabled={busy}
                    className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] px-3 py-1 text-[11px] font-medium text-[#8B8B92] hover:border-[#26E0C7]/50 hover:bg-[#26E0C7]/10 hover:text-[#26E0C7] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] p-2.5"
            >
              <div className="flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#121214] pl-3.5 pr-1.5 py-1.5 transition-all focus-within:border-[#26E0C7]/50 focus-within:ring-2 focus-within:ring-[#26E0C7]/15">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about ORoX..."
                  aria-label="Ask ORoX Assistant"
                  className="flex-1 bg-transparent text-xs text-[#F3F3F0] placeholder:text-[#6E6E76] outline-none"
                />
                <motion.button
                  type="submit"
                  disabled={busy || !input.trim()}
                  whileHover={input.trim() && !busy ? { scale: 1.06 } : undefined}
                  whileTap={input.trim() && !busy ? { scale: 0.92 } : undefined}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5B2E] to-[#e9471b] text-white shadow-[0_4px_12px_rgba(255,91,46,0.35)] hover:brightness-110 disabled:opacity-35 disabled:shadow-none transition-all cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close ORoX Assistant" : "Open ORoX Assistant"}
        className="group relative inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.16)] bg-[#17171a]/95 px-4 py-2.5 text-xs font-medium text-[#F3F3F0] shadow-[0_12px_32px_rgba(0,0,0,0.42),0_0_0_1px_rgba(38,224,199,0.12)] backdrop-blur-xl hover:border-[#26E0C7]/55 transition-colors cursor-pointer"
      >
        <MiniRobotBadge thinking={open && busy} />
        <span className="hidden sm:inline tracking-tight">
          {open ? "Close chat" : "Ask ORoX"}
        </span>
      </motion.button>
    </div>
  );
}
