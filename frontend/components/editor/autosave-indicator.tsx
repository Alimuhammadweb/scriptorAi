"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, AlertCircle } from "lucide-react";
import { useEditorStore } from "@/lib/store/editor-store";

export function AutosaveIndicator() {
  const status = useEditorStore((s) => s.saveStatus);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    if (status === "saved") setSavedAt(new Date());
  }, [status]);

  if (status === "saving") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-ink-900/45 dark:text-white/40">
        <Loader2 className="h-3 w-3 animate-spin" /> Saving…
      </span>
    );
  }

  if (status === "error") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-red-600">
        <AlertCircle className="h-3 w-3" /> Couldn't save — retrying
      </span>
    );
  }

  if (status === "saved" && savedAt) {
    return (
      <span className="flex items-center gap-1.5 text-xs text-ink-900/45 dark:text-white/40">
        <Check className="h-3 w-3" /> Saved just now
      </span>
    );
  }

  return <span className="text-xs text-ink-900/30 dark:text-white/25">All changes saved</span>;
}
