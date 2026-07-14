import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 dark:bg-canvas-dark">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <BookOpen className="h-5 w-5 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
          <span className="font-display text-lg font-medium">Scriptor AI</span>
        </Link>
        {children}
      </div>
    </div>
  );
}
