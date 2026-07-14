"use client";

import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/components/books/book-card";
import { NewBookDialog } from "@/components/books/new-book-dialog";
import { useBooks } from "@/hooks/use-books";

type SortKey = "updated" | "title" | "words";

export function BookGrid() {
  const { data: books, isLoading } = useBooks();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("updated");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!books) return [];
    const q = query.trim().toLowerCase();
    const list = q ? books.filter((b) => b.title.toLowerCase().includes(q)) : [...books];
    return list.sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "words") return b.totalWords - a.totalWords;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [books, query, sort]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/35 dark:text-white/30" />
          <Input
            placeholder="Search your books"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-10 rounded-sm border border-ink-100 bg-white px-3 text-sm dark:bg-canvas-panel dark:border-canvas-border"
          >
            <option value="updated">Recently edited</option>
            <option value="title">Title A–Z</option>
            <option value="words">Word count</option>
          </select>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" /> New book
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-md bg-ink-50 dark:bg-white/5" />
          ))}
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="mt-16 flex flex-col items-center justify-center text-center">
          <p className="font-display text-lg">No books yet</p>
          <p className="mt-1 max-w-xs text-sm text-ink-900/50 dark:text-white/40">
            Start your first book and Scriptor will save every draft as you write.
          </p>
          <Button className="mt-5" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" /> Create your first book
          </Button>
        </div>
      )}

      {!isLoading && filtered.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {dialogOpen && <NewBookDialog onClose={() => setDialogOpen(false)} />}
    </div>
  );
}
