"use client";

import { useEffect } from "react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import CharacterCount from "@tiptap/extension-character-count";
import Placeholder from "@tiptap/extension-placeholder";
import { useEditorStore } from "@/lib/store/editor-store";

export function useChapterEditor(chapterId: string, initialContent: string) {
  const setCounts = useEditorStore((s) => s.setCounts);
  const setActiveChapter = useEditorStore((s) => s.setActiveChapter);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }),
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      CharacterCount,
      Placeholder.configure({ placeholder: "Start writing your chapter…" }),
    ],
    content: initialContent,
    editorProps: {
      attributes: { class: "editor-prose focus:outline-none" },
    },
    onUpdate: ({ editor }) => {
      setCounts(editor.storage.characterCount.words(), editor.storage.characterCount.characters());
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    setActiveChapter(chapterId);
    if (editor) {
      // Chapters share one editor instance; useEditor's `content` option
      // only seeds the doc on first mount, so switching chapters needs an
      // explicit setContent to load the newly selected chapter's text.
      editor.commands.setContent(initialContent, false);
      setCounts(editor.storage.characterCount.words(), editor.storage.characterCount.characters());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId, editor]);

  return editor;
}
