"use client";

import type { Editor } from "@tiptap/react";
import { EditorContent } from "@tiptap/react";
import { EditorToolbar } from "@/components/editor/toolbar";
import { useEditorStore } from "@/lib/store/editor-store";
import { useAutoSave } from "@/hooks/use-auto-save";
import { estimateReadingTime } from "@/lib/utils";

interface ChapterEditorProps {
  editor: Editor | null;
  onSave: (content: string) => Promise<void>;
}

/**
 * Presentational editor pane. The TipTap `editor` instance is created by
 * the parent (via useChapterEditor) so it can also be shared with the AI
 * panel for inline insertion.
 */
export function ChapterEditor({ editor, onSave }: ChapterEditorProps) {
  const wordCount = useEditorStore((s) => s.wordCount);
  const html = editor?.getHTML() ?? "";
  useAutoSave(html, onSave);

  return (
    <div className="flex flex-col">
      <EditorToolbar editor={editor} />
      <div className="mx-auto w-full max-w-3xl px-8 py-8">
        <EditorContent editor={editor} />
      </div>
      <div className="sticky bottom-0 flex items-center justify-center gap-4 border-t border-ink-100 bg-white/95 py-2 font-mono text-[11px] text-ink-900/40 backdrop-blur dark:bg-canvas-panel/95 dark:border-canvas-border dark:text-white/35">
        <span>{wordCount.toLocaleString()} words</span>
        <span>·</span>
        <span>{estimateReadingTime(wordCount)} min read</span>
      </div>
    </div>
  );
}
