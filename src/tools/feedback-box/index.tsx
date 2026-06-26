"use client";

import { useState } from "react";
import { registerTool } from "@/lib/tool-registry";
import { Button } from "@/components/ui/Button";
import type { ToolModule, ToolProps } from "@/types/tool";

import type { FormEvent } from "react";

function FeedbackBoxTool({ config }: ToolProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    setStatus("sent");
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-emerald-100 bg-emerald-50 p-6 shadow-sm">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
            Suggestion Box
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Share tools and improvement ideas
          </h2>
        </div>
        <p className="mt-4 text-gray-700">
          Tell us what tools you want next, which study features are missing, or
          how we can make Tools2Learn better.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-slate-900">
            Your suggestion
          </label>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={6}
            className="input w-full min-h-[180px] resize-none border-slate-200 bg-slate-50"
            placeholder="What study tool or feature should we add next?"
          />
          <div className="flex flex-wrap gap-3 items-center">
            <Button type="submit" size="lg" className="min-w-[180px]">
              Submit Suggestion
            </Button>
            {status === "sent" && (
              <p className="text-sm text-emerald-700">
                Thanks! Your suggestion has been received.
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}

const toolModule: ToolModule = {
  config: {
    id: "feedback-box",
    name: "Feedback Box",
    description:
      "Submit ideas for new tools and improvements so Tools2Learn can grow with your needs.",
    longDescription:
      "A suggestion tool for students to request new study features, report missing tools, and share ideas directly with the Tools2Learn team.",
    category: "other",
    icon: "help-circle",
    route: "/tools/feedback-box",
    featured: false,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["feedback", "suggestions", "tools", "ideas"],
    estimatedTime: 3,
    difficulty: "beginner",
  },
  component: FeedbackBoxTool,
};

registerTool(toolModule);
export default toolModule;
