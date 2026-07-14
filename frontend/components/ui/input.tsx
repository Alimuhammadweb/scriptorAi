import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => (
    <div className="w-full">
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-sm border border-ink-100 bg-white px-3.5 text-sm text-ink-900 placeholder:text-ink-900/35 transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-500",
          "dark:bg-canvas-panel dark:border-canvas-border dark:text-white dark:placeholder:text-white/30",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  )
);
Input.displayName = "Input";
