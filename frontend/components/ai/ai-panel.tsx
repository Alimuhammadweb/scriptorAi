"use client";

import { useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  X,
  PenTool,
  SpellCheck,
  Sparkles,
  Briefcase,
  Type,
  Heading2,
  FileText,
  ListTree,
  Languages,
  Lightbulb,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AiActionButton } from "@/components/ai/ai-action-button";
import { useAiAssist } from "@/hooks/use-ai";
import { useEditorStore } from "@/lib/store/editor-store";
import type { AiAction } from "@/lib/types";

const ACTIONS: { action: AiAction; icon: typeof PenTool; label: string; description: string }[] = [
  { action: "continue_writing", icon: PenTool, label: "Continue writing", description: "Extend the current passage in your voice" },
  { action: "fix_grammar", icon: SpellCheck, label: "Fix grammar", description: "Correct spelling and grammar mistakes" },
  { action: "improve_style", icon: Sparkles, label: "Improve style", description: "Sharpen word choice and flow" },
  { action: "rewrite_professionally", icon: Briefcase, label: "Rewrite professionally", description: "A more polished, formal version" },
  { action: "generate_book_title", icon: Type, label: "Generate book title", description: "Ideas based on your description" },
  { action: "generate_chapter_title", icon: Heading2, label: "Generate chapter title", description: "A title that fits this chapter" },
  { action: "create_description", icon: FileText, label: "Create description", description: "A back-cover style summary" },
  { action: "summarize_chapter", icon: ListTree, label: "Summarize chapter", description: "A short synopsis of the selection" },
  { action: "translate_text", icon: Languages, label: "Translate text", description: "Move this passage into another language" },
  { action: "generate_ideas", icon: Lightbulb, label: "Generate ideas", description: "Suggestions for what happens next" },
];

interface AiPanelProps {
  editor: Editor | null;
  onClose: () => void;
}

export function AiPanel({ editor, onClose }: AiPanelProps) {
  const aiAssist = useAiAssist();
  const [activeAction, setActiveAction] = useState<AiAction | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const toggleAiPanel = useEditorStore((s) => s.toggleAiPanel);

  const getInputText = () => {
    if (!editor) return "";
    const { from, to } = editor.state.selection;
    const selected = editor.state.doc.textBetween(from, to, " ");
    return selected || editor.getText();
  };

  const runAction = (action: AiAction) => {
    const text = getInputText();
    setActiveAction(action);
    setResult(null);
    aiAssist.mutate(
      { action, text },
      { onSuccess: (res) => setResult(res) }
    );
  };

  const insertResult = () => {
    if (!editor || !result) return;
    editor.chain().focus().insertContent(result).run();
    setResult(null);
    setActiveAction(null);
  };

  const close = () => {
    toggleAiPanel(false);
    onClose();
  };

  return (
    <aside className="flex h-screen w-80 shrink-0 flex-col border-l border-ink-100 bg-white dark:bg-canvas-panel dark:border-canvas-border">
      <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3.5 dark:border-canvas-border">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
          <h2 className="text-sm font-medium">AI assistant</h2>
        </div>
        <button onClick={close} aria-label="Close AI panel" className="text-ink-900/40 hover:text-ink-900 dark:text-white/40">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {!result && !aiAssist.isPending && (
          <div className="space-y-0.5">
            {ACTIONS.map((a) => (
              <AiActionButton
                key={a.action}
                icon={a.icon}
                label={a.label}
                description={a.description}
                onClick={() => runAction(a.action)}
              />
            ))}
          </div>
        )}

        {aiAssist.isPending && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-sm text-ink-900/50 dark:text-white/40">
            <Loader2 className="h-5 w-5 animate-spin" />
            Thinking through your text…
          </div>
        )}

        {result && !aiAssist.isPending && (
          <div className="p-2">
            <p className="mb-2 text-xs font-medium text-ink-900/50 dark:text-white/40">
              {ACTIONS.find((a) => a.action === activeAction)?.label}
            </p>
            <div className="max-h-80 overflow-y-auto rounded-sm border border-ink-100 bg-paper p-3 text-sm leading-relaxed dark:bg-canvas-dark dark:border-canvas-border">
              {result}
            </div>
            <div className="mt-3 flex gap-2">
              <Button size="sm" onClick={insertResult} className="flex-1">Insert into editor</Button>
              <Button size="sm" variant="secondary" onClick={() => { setResult(null); setActiveAction(null); }}>
                Discard
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
