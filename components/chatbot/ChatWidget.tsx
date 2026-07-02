"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, m, LazyMotion, domAnimation } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";
import { chatPanelVariants } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  id: "init",
  role: "assistant",
  content: "Hi! I'm KaSar AI. I can help you learn about our products, services, and pricing. What would you like to know?",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 15000);
    const scrollHandler = () => {
      if (window.scrollY > window.innerHeight * 0.4) setVisible(true);
    };
    window.addEventListener("scroll", scrollHandler, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", scrollHandler); };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content ?? "I'm sorry, I couldn't process that. Please try again or contact us directly.",
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: "I'm having trouble connecting right now. Please reach out to us at hello@kasar.tech." }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Chat Panel */}
        <AnimatePresence>
          {open && (
            <m.div
              variants={chatPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="KaSar AI chat"
              className="w-80 sm:w-96 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] shadow-[var(--shadow-xl)] flex flex-col overflow-hidden"
              style={{ height: "480px" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[var(--color-brand-teal)] text-white shrink-0">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none">KaSar AI</p>
                    <p className="text-xs text-teal-100 mt-0.5">Typically replies instantly</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" aria-live="polite" aria-label="Chat messages">
                {messages.map((msg) => (
                  <div key={msg.id} className={cn("flex gap-2 max-w-[90%]", msg.role === "user" ? "self-end flex-row-reverse" : "self-start")}>
                    <div className={cn("h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                      msg.role === "assistant" ? "bg-[var(--color-brand-teal)] text-white" : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]"
                    )}>
                      {msg.role === "assistant" ? <Bot className="h-3.5 w-3.5" aria-hidden="true" /> : <User className="h-3.5 w-3.5" aria-hidden="true" />}
                    </div>
                    <div className={cn("px-3 py-2 rounded-2xl text-sm leading-relaxed",
                      msg.role === "assistant"
                        ? "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] rounded-tl-sm"
                        : "bg-[var(--color-brand-teal)] text-white rounded-tr-sm"
                    )}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="self-start flex gap-2">
                    <div className="h-7 w-7 rounded-full bg-[var(--color-brand-teal)] flex items-center justify-center">
                      <Bot className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </div>
                    <div className="bg-[var(--color-bg-secondary)] px-3 py-2 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-muted)] animate-bounce [animation-delay:0ms]" aria-hidden="true" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-muted)] animate-bounce [animation-delay:150ms]" aria-hidden="true" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-muted)] animate-bounce [animation-delay:300ms]" aria-hidden="true" />
                      <span className="sr-only">KaSar AI is typing</span>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="px-3 py-3 border-t border-[var(--color-border)] shrink-0">
                <div className="flex items-end gap-2">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about our services…"
                    aria-label="Chat message input"
                    rows={1}
                    className="flex-1 resize-none bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-md)] px-3 py-2 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] max-h-24 transition-all"
                    style={{ minHeight: "38px" }}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    aria-label="Send message"
                    className="h-9 w-9 flex items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-teal)] text-white hover:bg-[var(--color-brand-teal-light)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Bubble */}
        <AnimatePresence>
          {visible && (
            <m.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close KaSar AI chat" : "Open KaSar AI chat"}
              aria-expanded={open}
              className="h-14 w-14 rounded-full bg-[var(--color-brand-teal)] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {open
                  ? <m.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="h-6 w-6" /></m.span>
                  : <m.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><MessageCircle className="h-6 w-6" /></m.span>
                }
              </AnimatePresence>
            </m.button>
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
