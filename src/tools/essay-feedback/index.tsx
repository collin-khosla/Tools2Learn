"use client";

import { useState } from "react";
import { registerTool } from "@/lib/tool-registry";
import { Button } from "@/components/ui/Button";
import type { ToolModule, ToolProps } from "@/types/tool";

import type { FormEvent } from "react";

export function EssayFeedbackTool({ config }: ToolProps) {
  const [essay, setEssay] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-amber-100 bg-amber-50 p-6 shadow-sm">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
            Essay Feedback
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Post your essay and get quick peer feedback
          </h2>
        </div>
        <p className="mt-4 text-gray-700">
          Share your essay drafts with other students, receive constructive
          comments, and improve your writing before submitting.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-slate-900">
            Paste a short essay excerpt
          </label>
          <textarea
            value={essay}
            onChange={(event) => setEssay(event.target.value)}
            rows={8}
            className="input w-full min-h-[220px] resize-none border-slate-200 bg-slate-50"
            placeholder="Share your essay paragraph, thesis statement, or conclusion..."
          />
          <div className="flex flex-wrap gap-3 items-center">
            <Button type="submit" size="lg" className="min-w-[180px]">
              Submit for Feedback
            </Button>
            {submitted && (
              <p className="text-sm text-emerald-700">
                Your essay excerpt has been queued for peer review.
              </p>
            )}
          </div>
        </form>
        <p className="mt-4 text-sm text-slate-500">
          This tool is designed to help you prepare drafts and see how other
          students might respond. Use it as a starting point for stronger
          writing.
        </p>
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
