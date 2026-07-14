"use client";

import { useEffect, useRef } from "react";
import { useEditorStore } from "@/lib/store/editor-store";

const AUTOSAVE_DELAY_MS = 5000;

/**
 * Debounces `content` and invokes `onSave` after AUTOSAVE_DELAY_MS of
 * silence, updating the shared editor save-status indicator.
 */
export function useAutoSave(
  content: string,
  onSave: (content: string) => Promise<void>
) {
  const setSaveStatus = useEditorStore((s) => s.setSaveStatus);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSavedRef = useRef(content);

  useEffect(() => {
    if (content === lastSavedRef.current) return;

    setSaveStatus("idle");
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      try {
        setSaveStatus("saving");
        await onSave(content);
        lastSavedRef.current = content;
        setSaveStatus("saved");
      } catch {
        setSaveStatus("error");
      }
    }, AUTOSAVE_DELAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content]);
}
