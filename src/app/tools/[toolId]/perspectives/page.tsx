"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import "@/tools";
import { getToolRegistry } from "@/lib/tool-registry";
import { ToolPageTemplate } from "@/components/layout";
import { normalizeRouteParam } from "@/lib/utils";

type DiscussionTopic = {
  id: string;
  title: string;
  prompt: string;
};

type DiscussionMessage = {
  id: string;
  topicId: string;
  bookTitle: string;
  author: string;
  message: string;
  votes: number;
  promoted: boolean;
  createdAt: string;
};

const TOPICS: DiscussionTopic[] = [
  {
    id: "gatsby-themes",
    title: "Themes in The Great Gatsby",
    prompt: "What does the green light symbolize in Gatsby’s world?",
  },
  {
    id: "mockingbird-symbols",
    title: "Symbols in To Kill a Mockingbird",
    prompt: "How does the mockingbird represent innocence and justice?",
  },
  {
    id: "janie-identity",
    title: "Character growth in Their Eyes Were Watching God",
    prompt: "How does Janie’s journey reveal ideas about identity?",
  },
];

function loadMessages(): DiscussionMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(
      "tools2learn-ela-book-discussions",
    );
    if (!stored) return [];
    return JSON.parse(stored) as DiscussionMessage[];
  } catch {
    return [];
  }
}

export default function PerspectivesPage() {
  const params = useParams<{ toolId?: string | string[] }>();
  const searchParams = useSearchParams();
  const topicId = searchParams?.get("topic") ?? "";
  const toolId = normalizeRouteParam(params?.toolId);
  const registry = getToolRegistry();
  const toolModule = toolId ? registry.get(toolId) : undefined;
  const [messages, setMessages] = useState<DiscussionMessage[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setMessages(loadMessages());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const selectedTopic = useMemo(
    () => TOPICS.find((topic) => topic.id === topicId),
    [topicId],
  );

  const topicMessages = useMemo(
    () => messages.filter((message) => message.topicId === topicId),
    [messages, topicId],
  );

  if (!toolModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Perspective page not found
          </h1>
          <p className="mt-4 text-slate-600">
            We couldn’t locate the book discussion tool. Return to the tools
            directory to continue.
          </p>
          <Link
            href="/tools"
            className="mt-6 inline-flex rounded-full bg-violet-700 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Back to Tools
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ToolPageTemplate
      tool={toolModule.config}
      instructions="View every perspective submitted for this book discussion topic."
    >
      <div className="space-y-8 p-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-700">
                Perspectives
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {selectedTopic?.title ?? "All Book Perspectives"}
              </h2>
            </div>
            <Link
              href={toolModule.config.route}
              className="inline-flex items-center justify-center rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-900 transition hover:bg-violet-100"
            >
              Back to Discussion
            </Link>
          </div>
          <p className="mt-4 text-gray-700">
            {selectedTopic
              ? selectedTopic.prompt
              : "Select a topic in the discussion tool to see perspectives for that book."}
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">
            Submitted Perspectives
          </h3>
          <div className="mt-4 space-y-4">
            {topicId && topicMessages.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
                No perspectives have been submitted yet for this topic.
              </div>
            ) : topicMessages.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
                Please open the ELA Book Discussion and choose a book topic to
                view its perspectives.
              </div>
            ) : (
              topicMessages.map((message) => (
                <article
                  key={message.id}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {message.author}
                      </p>
                      <p className="text-xs text-slate-500">
                        Book: {message.bookTitle}
                      </p>
                      <p className="mt-3 text-slate-700">{message.message}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-3 text-sm text-slate-700 sm:mt-0">
                      <span className="rounded-full bg-white px-3 py-1 border border-slate-200">
                        {message.votes} votes
                      </span>
                      {message.promoted && (
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700 border border-emerald-200">
                          Promoted
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </ToolPageTemplate>
  );
}
