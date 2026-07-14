"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const HUMAN_LINE = "The lighthouse keeper had not seen another soul in";
const AI_SUGGESTION = " eleven years, and he preferred it that way.";

export function LiveManuscript() {
  const [typed, setTyped] = useState("");
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    let i = 0;
    const typeTimer = setInterval(() => {
      i += 1;
      setTyped(HUMAN_LINE.slice(0, i));
      if (i >= HUMAN_LINE.length) {
        clearInterval(typeTimer);
        setTimeout(() => setShowSuggestion(true), 500);
      }
    }, 34);
    return () => clearInterval(typeTimer);
  }, []);

  useEffect(() => {
    if (!showSuggestion) return;
    const acceptTimer = setTimeout(() => setAccepted(true), 2200);
    return () => clearTimeout(acceptTimer);
  }, [showSuggestion]);

  return (
    <div className="relative rounded-lg border border-ink-100 bg-white shadow-soft dark:bg-canvas-panel dark:border-canvas-border">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3 dark:border-canvas-border">
        <div className="flex items-center gap-2 text-xs text-ink-900/50 dark:text-white/40">
          <span className="h-2 w-2 rounded-full bg-ink-100 dark:bg-white/20" />
          <span>Chapter 1 — The Keeper</span>
        </div>
        <span className="font-mono text-[11px] text-ink-900/40 dark:text-white/30">
          {typed.split(" ").filter(Boolean).length + (accepted ? 8 : 0)} words
        </span>
      </div>
      <div className="min-h-[220px] px-6 py-7">
        <p className="editor-prose">
          {typed}
          {!showSuggestion && <span className="inline-block w-[2px] h-[1.1em] bg-ink-700 dark:bg-white align-middle animate-caret ml-[1px]" />}
          <AnimatePresence>
            {showSuggestion && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: accepted ? 1 : 0.4 }}
                transition={{ duration: 0.4 }}
                className={accepted ? "" : "italic"}
              >
                {AI_SUGGESTION}
              </motion.span>
            )}
          </AnimatePresence>
        </p>
      </div>
      <AnimatePresence>
        {showSuggestion && !accepted && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-5 right-5 flex items-center gap-2 rounded-sm border border-ink-100 bg-paper px-3 py-1.5 text-xs text-ink-700 shadow-soft dark:bg-canvas-dark dark:border-canvas-border dark:text-white/70"
          >
            <Sparkles className="h-3.5 w-3.5 text-ink-500" strokeWidth={2} />
            Scriptor suggests a continuation
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
