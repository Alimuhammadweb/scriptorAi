import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "success";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs px-2 py-0.5 text-xs font-medium",
        variant === "default" && "bg-ink-50 text-ink-700 dark:bg-white/10 dark:text-white/80",
        variant === "outline" && "border border-ink-100 text-ink-700 dark:border-canvas-border dark:text-white/70",
        variant === "success" && "bg-emerald-50 text-emerald-700",
        className
      )}
      {...props}
    />
  );
}
