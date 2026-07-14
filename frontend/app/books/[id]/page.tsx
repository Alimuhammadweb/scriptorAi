"use client";

import { use, useEffect, useState } from "react";
import { ChaptersSidebar } from "@/components/editor/chapters-sidebar";
import { ChapterEditor } from "@/components/editor/editor";
import { BookHeader } from "@/components/editor/book-header";
import { AiPanel } from "@/components/ai/ai-panel";
import { useChapterEditor } from "@/hooks/use-chapter-editor";
import { useBook, useUpdateBook } from "@/hooks/use-books";
import { useChapters, useUpdateChapter } from "@/hooks/use-chapters";
import { useExportBook } from "@/hooks/use-export";
import { useEditorStore } from "@/lib/store/editor-store";

export default function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: bookId } = use(params);

  const { data: book } = useBook(bookId);
  const { data: chapters } = useChapters(bookId);
  const updateBook = useUpdateBook(bookId);
  const updateChapter = useUpdateChapter(bookId);
  const exportBook = useExportBook(bookId);

  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const aiPanelOpen = useEditorStore((s) => s.aiPanelOpen);
  const toggleAiPanel = useEditorStore((s) => s.toggleAiPanel);

  useEffect(() => {
    if (!activeChapterId && chapters && chapters.length > 0) {
      const sorted = [...chapters].sort((a, b) => a.order - b.order);
      const first = sorted[0];
      if (first) setActiveChapterId(first.id);
    }
  }, [chapters, activeChapterId]);

  const activeChapter = chapters?.find((c) => c.id === activeChapterId) ?? null;

  const editor = useChapterEditor(activeChapterId ?? "empty", activeChapter?.content ?? "");

  const saveChapter = async (content: string) => {
    if (!activeChapterId) return;
    await updateChapter.mutateAsync({ chapterId: activeChapterId, content });
  };

  return (
    <div className="flex h-screen">
      <ChaptersSidebar
        bookId={bookId}
        chapters={chapters ?? []}
        activeChapterId={activeChapterId}
        onSelect={setActiveChapterId}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <BookHeader
          title={book?.title ?? ""}
          onTitleCommit={(title) => updateBook.mutate({ title })}
          onToggleAi={() => toggleAiPanel()}
          onExport={() => exportBook.mutate()}
          exporting={exportBook.isPending}
        />
        <div className="flex-1 overflow-y-auto">
          {activeChapter ? (
            <ChapterEditor editor={editor} onSave={saveChapter} />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-ink-900/40 dark:text-white/30">
              Create a chapter to start writing.
            </div>
          )}
        </div>
      </div>

      {aiPanelOpen && <AiPanel editor={editor} onClose={() => toggleAiPanel(false)} />}
    </div>
  );
}
