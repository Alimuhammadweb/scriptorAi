import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center dark:bg-canvas-dark">
      <p className="font-mono text-xs uppercase tracking-wide text-ink-900/40 dark:text-white/30">Page not found</p>
      <h1 className="mt-3 font-display text-3xl font-medium">This chapter doesn't exist.</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-900/55 dark:text-white/45">
        The page you're looking for may have been moved or never written.
      </p>
      <Link href="/dashboard" className="mt-6">
        <Button>Back to your library</Button>
      </Link>
    </div>
  );
}
