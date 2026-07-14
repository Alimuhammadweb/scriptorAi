"use client";

import Link from "next/link";
import { useState } from "react";
import { MoreVertical, Copy, Trash2, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime, cn } from "@/lib/utils";
import type { Book } from "@/lib/types";
import { useDeleteBook, useDuplicateBook } from "@/hooks/use-books";

export function BookCard({ book }: { book: Book }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const deleteBook = useDeleteBook();
  const duplicateBook = useDuplicateBook();

  return (
    <Card className="group relative overflow-hidden transition-shadow hover:shadow-md">
      <Link href={`/books/${book.id}`} className="block">
        <div
          className={cn(
            "flex h-32 items-center justify-center bg-ink-50 dark:bg-white/5",
            !book.coverImage && "text-ink-100 dark:text-white/10"
          )}
          style={
            book.coverImage
              ? { backgroundImage: `url(${book.coverImage})`, backgroundSize: "cover", backgroundPosition: "center" }
              : undefined
          }
        >
          {!book.coverImage && <BookOpen className="h-8 w-8" strokeWidth={1.5} />}
        </div>
        <div className="p-4">
          {book.genre && (
            <Badge variant="outline" className="mb-2">{book.genre}</Badge>
          )}
          <h3 className="line-clamp-1 font-display text-base font-medium">{book.title || "Untitled book"}</h3>
          <p className="mt-1 line-clamp-2 text-xs text-ink-900/50 dark:text-white/40">
            {book.description || "No description yet."}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs text-ink-900/40 dark:text-white/35">
            <span className="font-mono">{book.totalWords.toLocaleString()} words</span>
            <span>Edited {formatRelativeTime(book.updatedAt)}</span>
          </div>
        </div>
      </Link>

      <div className="absolute right-2 top-2">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Book actions"
          className="rounded-sm bg-white/90 p-1.5 text-ink-900/60 opacity-0 shadow-soft transition-opacity hover:text-ink-900 group-hover:opacity-100 dark:bg-canvas-panel/90 dark:text-white/50"
        >
          <MoreVertical className="h-4 w-4" strokeWidth={1.75} />
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-1 w-40 rounded-sm border border-ink-100 bg-white py-1 text-sm shadow-soft dark:bg-canvas-panel dark:border-canvas-border">
            <button
              onClick={() => {
                duplicateBook.mutate(book.id);
                setMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-ink-50 dark:hover:bg-white/5"
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} /> Duplicate
            </button>
            <button
              onClick={() => {
                deleteBook.mutate(book.id);
                setMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} /> Delete
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
