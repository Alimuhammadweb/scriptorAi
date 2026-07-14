"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function AiActionButton({
  icon: Icon,
  label,
  description,
  disabled,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-start gap-3 rounded-sm border border-transparent px-3 py-2.5 text-left transition-colors hover:border-ink-100 hover:bg-ink-50 disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-white/5 dark:hover:border-canvas-border"
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-ink-900/45 dark:text-white/35">{description}</span>
      </span>
    </button>
  );
}
