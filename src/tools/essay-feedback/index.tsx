"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { registerTool } from "@/lib/tool-registry";
import { Button } from "@/components/ui/Button";
import { storage } from "@/lib/utils";
import type { ToolModule } from "@/types/tool";

import type { FormEvent } from "react";

type EssayEntry = {
  id: string;
  content: string;
  createdAt: string;
};

const STORAGE_KEY = "tools2learn-essay-feedback-submissions";

function loadEssays(): EssayEntry[] {
  return storage.get<EssayEntry[]>(STORAGE_KEY, []);
}

function saveEssays(essays: EssayEntry[]) {
  storage.set(STORAGE_KEY, essays);
}

export function EssayFeedbackTool() {
  const [essay, setEssay] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [essayCount, setEssayCount] = useState(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setEssayCount(loadEssays().length);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = essay.trim();
    if (!trimmed) return;

    const nextEssay: EssayEntry = {
      id: crypto.randomUUID(),
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextEssays = [nextEssay, ...loadEssays()];
    saveEssays(nextEssays);
    setEssayCount(nextEssays.length);
    setEssay("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-100 via-amber-50 to-white p-6 shadow-xl shadow-amber-100/50">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700 shadow-sm shadow-amber-200/50">
            Essay Feedback
          </div>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Share your writing and get helpful peer suggestions
          </h2>
          <p className="mt-4 text-slate-700 sm:text-lg">
            Paste your essay paragraph, thesis, or conclusion and let others
            review it in a friendly feedback space.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-900">
              Paste a short essay excerpt
            </label>
            <textarea
              value={essay}
              onChange={(event) => setEssay(event.target.value)}
              rows={9}
              className="input w-full min-h-[240px] resize-none rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
              placeholder="Share your essay paragraph, thesis statement, or conclusion..."
            />
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <Button
              type="submit"
              size="lg"
              className="min-w-[180px] bg-amber-600 text-white hover:bg-amber-700 border-amber-600"
            >
              Submit for Feedback
            </Button>
            <Link
              href="/tools/essay-feedback/essays"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
            >
              Browse Submitted Essays ({essayCount})
            </Link>
            {submitted && (
              <p className="text-sm text-emerald-700">
                Your essay excerpt has been queued for peer review.
              </p>
            )}
          </div>
        </form>
        <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 shadow-sm">
          <p className="font-semibold text-slate-900">
            Tips for better feedback
          </p>
          <ul className="mt-3 list-inside list-disc space-y-2">
            <li>Include a clear thesis or main idea for easier review.</li>
            <li>Focus on one paragraph or section at a time.</li>
            <li>
              Use the essay library to see how others have written similar
              ideas.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

const toolModule: ToolModule = {
  config: {
    id: "essay-feedback",
    name: "Essay Feedback",
    description:
      "Post essays for feedback from other students and improve your writing with community insights.",
    longDescription:
      "A peer feedback tool that lets students share essay excerpts and receive suggestions for improvement. Ideal for drafts, thesis statements, and revisions.",
    category: "writing",
    icon: "file-text",
    route: "/tools/essay-feedback",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["essay", "feedback", "writing", "peer review", "ELA"],
    estimatedTime: 10,
    difficulty: "beginner",
  },
  component: EssayFeedbackTool,
};

registerTool(toolModule);
export default toolModule;
