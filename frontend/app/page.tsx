import Link from "next/link";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { LiveManuscript } from "@/components/marketing/live-manuscript";
import { Button } from "@/components/ui/button";
import {
  Wand2,
  FileDown,
  SaveAll,
  BookMarked,
  PenLine,
  Languages,
} from "lucide-react";

const chapters = [
  {
    label: "Chapter 1",
    title: "Draft",
    copy: "Open a blank book and start writing in a distraction-free editor built for long-form work — headings, chapters, and a word count that actually matters.",
  },
  {
    label: "Chapter 2",
    title: "Refine",
    copy: "Ask your AI co-writer to fix grammar, tighten a paragraph, or continue a scene. Suggestions land inline, never replacing your voice without asking.",
  },
  {
    label: "Chapter 3",
    title: "Publish",
    copy: "Export a formatted PDF with a cover page, table of contents, and page numbers — ready to send to an editor, printer, or reader.",
  },
];

const features = [
  { icon: PenLine, title: "Chapter-based editor", copy: "Organize a full manuscript into chapters with live word and character counts." },
  { icon: Wand2, title: "AI writing assistant", copy: "Ten focused actions, from continuing a passage to generating a title, without leaving the page." },
  { icon: SaveAll, title: "Autosave, always", copy: "Every pause in typing quietly saves a draft. Nothing is ever lost to a closed tab." },
  { icon: BookMarked, title: "One dashboard, every book", copy: "Track total words, recent edits, and progress across every project you're writing." },
  { icon: Languages, title: "Translate on demand", copy: "Move a chapter into another language for review without breaking your formatting." },
  { icon: FileDown, title: "Print-ready export", copy: "A single click produces a formatted PDF with contents, chapters, and page numbers." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-paper dark:bg-canvas-dark">
      <PublicNavbar />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:items-center md:pt-24">
        <div className="animate-fade-up">
          <span className="mb-5 inline-block rounded-xs border border-ink-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-ink-700 dark:border-canvas-border dark:text-ink-400">
            Now drafting with Gemini
          </span>
          <h1 className="font-display text-[2.75rem] font-medium leading-[1.08] tracking-tight text-ink-900 dark:text-white md:text-6xl">
            Write the book you keep meaning to start.
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-900/65 dark:text-white/60">
            Scriptor AI is a writing desk, not a social feed. Draft chapters,
            get help exactly when you ask for it, and export a finished
            manuscript — all in one page.
          </p>
          <div className="mt-9 flex items-center gap-3">
            <Link href="/register">
              <Button size="lg">Start your first book</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="secondary">Log in</Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-ink-900/40 dark:text-white/30">
            No credit card required · unlimited books
          </p>
        </div>
        <div className="animate-fade-up [animation-delay:150ms]">
          <LiveManuscript />
        </div>
      </section>

      {/* How it works — chapters, because the content really is sequential */}
      <section id="how-it-works" className="border-y border-ink-100 bg-ink-50/40 py-20 dark:bg-white/[0.02] dark:border-canvas-border">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Three chapters to a finished manuscript
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {chapters.map((c) => (
              <div key={c.title} className="border-l-2 border-ink-700 pl-5 dark:border-ink-400">
                <p className="font-mono text-xs uppercase tracking-wide text-ink-700 dark:text-ink-400">{c.label}</p>
                <h3 className="mt-2 font-display text-xl font-medium">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-900/60 dark:text-white/55">{c.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Everything a manuscript needs
        </h2>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <f.icon className="h-5 w-5 text-ink-700 dark:text-ink-400" strokeWidth={1.75} />
              <h3 className="mt-3 font-medium text-ink-900 dark:text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60 dark:text-white/55">{f.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-lg border border-ink-100 bg-ink-900 px-8 py-14 text-center dark:border-canvas-border">
          <h2 className="font-display text-3xl font-medium text-white md:text-4xl">
            Your book starts on a blank page. Open one now.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
            Free while in beta. Unlimited books, unlimited chapters.
          </p>
          <Link href="/register" className="mt-8 inline-block">
            <Button size="lg" variant="secondary">Create your account</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-ink-100 py-8 text-center text-xs text-ink-900/40 dark:border-canvas-border dark:text-white/30">
        © {new Date().getFullYear()} Scriptor AI. All rights reserved.
      </footer>
    </div>
  );
}
