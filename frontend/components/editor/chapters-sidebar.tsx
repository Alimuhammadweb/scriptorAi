"use client";

import { Plus, FileText, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Chapter } from "@/lib/types";
import { useCreateChapter, useDeleteChapter } from "@/hooks/use-chapters";

interface ChaptersSidebarProps {
  bookId: string;
  chapters: Chapter[];
  activeChapterId: string | null;
  onSelect: (chapterId: string) => void;
}

export function ChaptersSidebar({ bookId, chapters, activeChapterId, onSelect }: ChaptersSidebarProps) {
  const createChapter = useCreateChapter(bookId);
  const deleteChapter = useDeleteChapter(bookId);

  const addChapter = () => {
    createChapter.mutate(`Chapter ${chapters.length + 1}`, {
      onSuccess: (chapter) => onSelect(chapter.id),
    });
  };

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-ink-100 bg-white dark:bg-canvas-panel dark:border-canvas-border">
      <div className="flex items-center justify-between px-4 py-3.5">
        <h2 className="text-sm font-medium">Chapters</h2>
        <button
          onClick={addChapter}
          aria-label="Add chapter"
          className="rounded-xs p-1 text-ink-900/50 hover:bg-ink-50 hover:text-ink-900 dark:text-white/40 dark:hover:bg-white/5"
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex-1 space-y-0.5 overflow-y-auto px-2">
        {chapters
          .sort((a, b) => a.order - b.order)
          .map((chapter, i) => (
            <div
              key={chapter.id}
              className={cn(
                "group flex items-center gap-2 rounded-sm px-2.5 py-2 text-sm cursor-pointer",
                chapter.id === activeChapterId
                  ? "bg-ink-50 text-ink-900 dark:bg-white/10 dark:text-white"
                  : "text-ink-900/60 hover:bg-ink-50 dark:text-white/50 dark:hover:bg-white/5"
              )}
              onClick={() => onSelect(chapter.id)}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span className="min-w-0 flex-1 truncate">
                {i + 1}. {chapter.title || "Untitled chapter"}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChapter.mutate(chapter.id);
                }}
                aria-label="Delete chapter"
                className="shrink-0 opacity-0 group-hover:opacity-100 text-ink-900/30 hover:text-red-600 dark:text-white/25"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          ))}

        {chapters.length === 0 && (
          <p className="px-2.5 py-3 text-xs text-ink-900/40 dark:text-white/30">
            No chapters yet — add your first one.
          </p>
        )}
      </div>
    </aside>
  );
}
