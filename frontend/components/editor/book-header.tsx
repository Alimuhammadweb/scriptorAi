"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Sparkles, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AutosaveIndicator } from "@/components/editor/autosave-indicator";

interface BookHeaderProps {
  title: string;
  onTitleCommit: (title: string) => void;
  onToggleAi: () => void;
  onExport: () => void;
  exporting: boolean;
}

export function BookHeader({ title, onTitleCommit, onToggleAi, onExport, exporting }: BookHeaderProps) {
  const [localTitle, setLocalTitle] = useState(title);

  // Keep the field in sync if the book loads/changes after mount, without
  // clobbering what the user is actively typing.
  useEffect(() => setLocalTitle(title), [title]);

  return (
    <header className="flex h-14 items-center justify-between border-b border-ink-100 px-4 dark:border-canvas-border">
      <div className="flex min-w-0 items-center gap-3">
        <Link href="/dashboard" aria-label="Back to dashboard" className="text-ink-900/50 hover:text-ink-900 dark:text-white/40">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        </Link>
        <input
          value={localTitle}
          onChange={(e) => setLocalTitle(e.target.value)}
          onBlur={() => {
            if (localTitle !== title) onTitleCommit(localTitle);
          }}
          placeholder="Untitled book"
          className="min-w-0 truncate bg-transparent font-display text-base font-medium outline-none placeholder:text-ink-900/30 dark:placeholder:text-white/25"
        />
      </div>

      <div className="flex items-center gap-4">
        <AutosaveIndicator />
        <Button size="sm" variant="secondary" onClick={onExport} disabled={exporting}>
          {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Export PDF
        </Button>
        <Button size="sm" onClick={onToggleAi}>
          <Sparkles className="h-4 w-4" /> Ask AI
        </Button>
      </div>
    </header>
  );
}
