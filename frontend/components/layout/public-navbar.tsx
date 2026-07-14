import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100/70 bg-paper/80 backdrop-blur dark:bg-canvas-dark/80 dark:border-canvas-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
          <span className="font-display text-lg font-medium tracking-tight">Scriptor AI</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-ink-900/70 dark:text-white/60 md:flex">
          <a href="#how-it-works" className="hover:text-ink-900 dark:hover:text-white">How it works</a>
          <a href="#features" className="hover:text-ink-900 dark:hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-ink-900 dark:hover:text-white">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" size="sm">Start writing</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
