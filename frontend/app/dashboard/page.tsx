"use client";

import { BookOpen, Type, Clock, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { BookGrid } from "@/components/books/book-grid";
import { useDashboardStats } from "@/hooks/use-books";

export default function DashboardPage() {
  const { data: stats } = useDashboardStats();

  return (
    <div className="mx-auto max-w-6xl px-8 py-10">
      <h1 className="font-display text-2xl font-medium">Your library</h1>
      <p className="mt-1 text-sm text-ink-900/50 dark:text-white/40">
        Every book you're writing, in one place.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Total books" value={stats?.totalBooks ?? "—"} />
        <StatCard icon={Type} label="Words written" value={stats?.totalWords?.toLocaleString() ?? "—"} />
        <StatCard icon={TrendingUp} label="Words this week" value={stats?.wordsThisWeek?.toLocaleString() ?? "—"} />
        <StatCard icon={Clock} label="Recently edited" value={stats?.recentBooks?.length ?? "—"} />
      </div>

      <div className="mt-10">
        <BookGrid />
      </div>
    </div>
  );
}
