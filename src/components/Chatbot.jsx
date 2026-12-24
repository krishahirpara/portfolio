import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  MessageSquare,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  categorizedQuestions,
  chatbotCategories,
  chatbotWelcomeMessage,
  getPortfolioResponse,
} from '../data/chatbotKnowledge';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [messages, setMessages] = useState([chatbotWelcomeMessage]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [open, messages]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = getPortfolioResponse(trimmed);
    const replyMsg = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      source: reply.source,
      sectionId: reply.sectionId,
      sectionLabel: reply.sectionLabel,
      tags: reply.tags,
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    setMessages([chatbotWelcomeMessage]);
  };

  const handleJumpToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const visiblePrompts = categorizedQuestions[activeCategory] || categorizedQuestions.all;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Ask About Krisha portfolio assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(560px,calc(100vh-105px))] w-[min(385px,calc(100vw-2.25rem))] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#111827]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 bg-gradient-to-r from-[#101828] via-[#1E293B] to-[#312E81] px-4 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Bot className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight">
                  <h3 className="truncate font-display text-sm font-bold">Ask About Krisha</h3>
                  <p className="truncate text-[11px] text-slate-300">
                    Knowledge-based portfolio assistant
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear chat"
                  aria-label="Clear chat history"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close chat"
                  aria-label="Close assistant"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Honesty notice + Analytics mini-indicator */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-1.5 text-[10px] text-[#64748B] dark:border-slate-800 dark:bg-[#0B1120] dark:text-[#94A3B8]">
              <span>Answers locally from verified data (not a live AI).</span>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                <BarChart3 className="h-3 w-3" aria-hidden="true" />
                Analytics
              </span>
            </div>

            {/* Messages */}
            <div className="subtle-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                        isBot
                          ? 'rounded-tl-sm border border-slate-200/80 bg-[#F8FAFC] text-[#1E293B] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#E2E8F0]'
                          : 'rounded-tr-sm bg-[#6366F1] text-white shadow-xs'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {/* Verified Analytics Tags inside bot reply */}
                      {isBot && msg.tags?.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1 border-t border-slate-200/70 pt-2 dark:border-slate-800">
                          {msg.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[#6366F1]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Source label + 1-click section jump */}
                      {isBot && (msg.source || msg.sectionId) && (
                        <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                          {msg.source && <span className="font-mono">{msg.source}</span>}
                          {msg.sectionId && (
                            <button
                              type="button"
                              onClick={() => handleJumpToSection(msg.sectionId)}
                              className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
                            >
                              <span>{msg.sectionLabel || 'View Section'}</span>
                              <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Topic Filter & Suggested Questions */}
              <div className="pt-2">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                    Suggested Prompts
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {chatbotCategories.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setActiveCategory(cat.id)}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#101828] text-white dark:bg-[#6366F1]'
                              : 'bg-slate-100 text-[#64748B] hover:text-[#111827] dark:bg-slate-800 dark:text-[#94A3B8]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {visiblePrompts.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#334155] transition-colors hover:border-[#6366F1]/50 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:hover:border-[#6366F1]/60 dark:hover:text-[#A5B4FC]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#111827]"
            >
              <label htmlFor="chatbot-input" className="sr-only">
                Ask a question about Krisha
              </label>
              <input
                ref={inputRef}
                id="chatbot-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Data Analytics, SQL, projects..."
                className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#111827] placeholder-[#94A3B8] focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 sm:text-sm dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:bg-[#0B1120]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#101828] text-white transition-colors hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating trigger button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? 'Close portfolio assistant' : 'Open Ask About Krisha assistant'}
        aria-expanded={open}
        className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#101828] via-[#6366F1] to-[#3B82F6] text-white shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
