"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, LayoutGrid, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useClerk } from "@clerk/nextjs";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const { signOut } = useClerk();
  const logout = () => signOut(() => router.push("/login"));

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-ink-100 bg-white dark:bg-canvas-panel dark:border-canvas-border">
      <div className="flex h-16 items-center gap-2 px-5">
        <BookOpen className="h-5 w-5 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
        <span className="font-display text-lg font-medium">Scriptor AI</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-ink-50 text-ink-900 dark:bg-white/10 dark:text-white"
                  : "text-ink-900/60 hover:bg-ink-50 dark:text-white/55 dark:hover:bg-white/5"
              )}
            >
              <link.icon className="h-4 w-4" strokeWidth={1.75} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-ink-100 p-3 dark:border-canvas-border">
        <div className="flex items-center justify-between rounded-sm px-2 py-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user?.fullName ?? "Your account"}</p>
            <p className="truncate text-xs text-ink-900/45 dark:text-white/40">
              {user?.primaryEmailAddress?.emailAddress}
            </p>
          </div>
          <button
            onClick={logout}
            aria-label="Log out"
            className="rounded-sm p-1.5 text-ink-900/50 hover:bg-ink-50 hover:text-ink-900 dark:text-white/40 dark:hover:bg-white/5"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </aside>
  );
}
