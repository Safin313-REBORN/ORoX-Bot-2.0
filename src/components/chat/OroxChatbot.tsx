"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Send, X } from "lucide-react";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import type { AssistantMood, ChatActionLink } from "@/lib/chatbot-kb";
import { useT } from "@/lib/i18n";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ChatActionLink[];
}

function MiniRobotBadge({
  thinking = false,
  mood = "idle",
}: {
  thinking?: boolean;
  mood?: AssistantMood;
}) {
  const eyeColor =
    mood === "love"
      ? "#ff4d8d"
      : mood === "curious"
      ? "#26E0C7"
      : mood === "proud"
      ? "#FFB800"
      : "#ff7b00";

  const bezelColor =
    mood === "love"
      ? "#ff4d8d"
      : mood === "curious"
      ? "#26E0C7"
      : "#ff7300";

  const renderEye = (side: "left" | "right") => {
    if (thinking) {
      return (
        <span
          className="h-[6px] w-[6px] rounded-[2px] bg-[#26E0C7] shadow-[0_0_6px_#26E0C7] animate-pulse"
          style={side === "right" ? { animationDelay: "180ms" } : undefined}
        />
      );
    }
    if (mood === "wink" && side === "right") {
      return (
        <span
          className="h-[2px] w-[6px] rounded-full"
          style={{ background: eyeColor, boxShadow: `0 0 6px ${eyeColor}` }}
        />
      );
    }
    if (mood === "sleepy") {
      return (
        <span
          className="h-[2px] w-[6px] rounded-full opacity-80"
          style={{ background: eyeColor, boxShadow: `0 0 5px ${eyeColor}` }}
        />
      );
    }
    if (mood === "happy") {
      return (
        <span
          className="h-[4px] w-[6px] rounded-t-full border-t-[2px] border-x-[1.5px] bg-transparent"
          style={{ borderColor: eyeColor }}
        />
      );
    }
    if (mood === "love") {
      return (
        <span
          className="text-[7px] leading-none animate-pulse"
          style={{ color: eyeColor, textShadow: `0 0 6px ${eyeColor}` }}
        >
          ♥
        </span>
      );
    }
    if (mood === "curious" && side === "right") {
      return (
        <span
          className="h-[7px] w-[7px] rounded-full transition-all"
          style={{ background: eyeColor, boxShadow: `0 0 6px ${eyeColor}` }}
        />
      );
    }
    return (
      <span
        className="h-[6px] w-[6px] rounded-[2px] orox-eye-blink transition-colors"
        style={{ background: eyeColor, boxShadow: `0 0 6px ${eyeColor}` }}
      />
    );
  };

  return (
    <span
      className="relative inline-flex h-7 w-9 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#3b3b3f] to-[#232326] p-[2.5px] shrink-0 transition-transform duration-300"
      style={{
        boxShadow: `0 2px 10px ${bezelColor}44`,
        transform:
          mood === "happy" || mood === "love"
            ? "scale(1.06)"
            : mood === "curious"
            ? "rotate(-4deg)"
            : undefined,
      }}
    >
      <span
        className="absolute -left-[2.5px] top-1/2 h-3.5 w-[3px] -translate-y-1/2 rounded-full transition-colors"
        style={{ background: bezelColor }}
      />
      <span
        className="absolute -right-[2.5px] top-1/2 h-3.5 w-[3px] -translate-y-1/2 rounded-full transition-colors"
        style={{ background: bezelColor }}
      />
      <span
        className="flex h-full w-full items-center justify-center gap-[3px] rounded-[7px] border-[1.5px] bg-[#0D0D0F] shadow-inner transition-colors"
        style={{ borderColor: bezelColor }}
      >
        {renderEye("left")}
        {renderEye("right")}
      </span>
    </span>
  );
}

export function OroxChatbot() {
  const pathname = usePathname();
  const { t } = useT();
  const isShopPage = pathname?.startsWith("/shop");
  const [open, setOpen] = React.useState(false);
  const welcomeMessage = React.useMemo<ChatMessage>(
    () => ({
      id: "welcome",
      role: "assistant",
      content: t.chatbot.welcome,
    }),
    [t.chatbot.welcome]
  );
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    welcomeMessage,
  ]);
  const [suggestions, setSuggestions] = React.useState<string[]>(
    t.chatbot.suggestions
  );
  const [hasChatted, setHasChatted] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [botMood, setBotMood] = React.useState<AssistantMood>("idle");
  const [resetSpin, setResetSpin] = React.useState(0);
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!hasChatted) {
      setMessages([welcomeMessage]);
      setSuggestions(t.chatbot.suggestions);
    }
  }, [hasChatted, welcomeMessage, t.chatbot.suggestions]);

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
    setHasChatted(true);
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
      if (res.ok && data.mood) {
        setBotMood(data.mood as AssistantMood);
      } else if (!res.ok) {
        setBotMood("sleepy");
      }
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
      }
    } catch {
      setBotMood("sleepy");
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
    setBotMood("idle");
    setHasChatted(false);
    setMessages([welcomeMessage]);
    setSuggestions(t.chatbot.suggestions);
  }

  return (
    <div
      className={`fixed right-4 sm:right-5 z-[80] flex flex-col items-end gap-3 ${
        isShopPage ? "bottom-[88px] lg:bottom-5" : "bottom-4 sm:bottom-5"
      }`}
    >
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
            className="mb-1 flex h-[min(510px,calc(100vh-128px))] w-[min(390px,calc(100vw-28px))] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#121216]/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-2xl backdrop-saturate-150"
          >
            <header className="relative flex items-center justify-between border-b border-[rgba(255,255,255,0.09)] bg-[#141417]/90 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <MiniRobotBadge thinking={busy} mood={botMood} />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-sm font-semibold text-[#F3F3F0] leading-tight tracking-tight">
                      ORoX Assistant
                    </h2>
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#8B8B92]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F9840A]" />
                    <span>Online · Product &amp; Order Q&amp;A</span>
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
              <div className="flex flex-wrap gap-1.5 border-t border-[rgba(255,255,255,0.07)] px-3 py-2.5">
                {suggestions.map((s) => (
                  <motion.button
                    key={s}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sendMessage(s)}
                    disabled={busy}
                    className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] px-3 py-1 text-[11px] font-medium text-[#8B8B92] hover:border-[#F9840A]/50 hover:bg-[#F9840A]/10 hover:text-[#F9840A] transition-colors cursor-pointer disabled:opacity-50"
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
              <div className="flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#121214] pl-3.5 pr-1.5 py-1.5 transition-all focus-within:border-[#F9840A]/50 focus-within:ring-2 focus-within:ring-[#F9840A]/15">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.chatbot.placeholder}
                  aria-label={t.chatbot.askLabel}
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
        className="group relative inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#121214]/85 px-4 py-2.5 text-xs font-medium text-[#F3F3F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl hover:border-[#F9840A]/55 transition-colors cursor-pointer"
      >
        <span className="shrink-0">
          <MiniRobotBadge thinking={open && busy} mood={botMood} />
        </span>
        <span className="hidden sm:inline tracking-tight whitespace-nowrap">
          {open ? t.chatbot.closeChat : t.chatbot.askLabel}
        </span>
      </motion.button>
    </div>
  );
}
