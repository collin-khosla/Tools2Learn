"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import "@/tools";
import { getToolRegistry } from "@/lib/tool-registry";
import { ToolPageTemplate } from "@/components/layout";
import { Button } from "@/components/ui/Button";
import {
  formatDate,
  generateId,
  normalizeRouteParam,
  storage,
} from "@/lib/utils";

const ESSAY_STORAGE_KEY = "tools2learn-essay-feedback-submissions";
const FEEDBACK_STORAGE_KEY = "tools2learn-essay-feedback-comments";

type EssayEntry = {
  id: string;
  content: string;
  createdAt: string;
};

type EssayFeedback = {
  id: string;
  essayId: string;
  editedContent: string;
  message: string;
  createdAt: string;
};

function loadEssays(): EssayEntry[] {
  return storage.get<EssayEntry[]>(ESSAY_STORAGE_KEY, []);
}

function loadFeedback(): EssayFeedback[] {
  return storage.get<EssayFeedback[]>(FEEDBACK_STORAGE_KEY, []);
}

function saveFeedback(entries: EssayFeedback[]) {
  storage.set(FEEDBACK_STORAGE_KEY, entries);
}

export default function EssayLibraryPage() {
  const params = useParams<{ toolId?: string | string[] }>();
  const toolId = normalizeRouteParam(params?.toolId);
  const registry = getToolRegistry();
  const toolModule = toolId ? registry.get(toolId) : undefined;
  const [essays, setEssays] = useState<EssayEntry[]>([]);
  const [feedback, setFeedback] = useState<EssayFeedback[]>([]);
  const [selectedEssayId, setSelectedEssayId] = useState<string>("");
  const [editedCopy, setEditedCopy] = useState("");
  const [commentMessage, setCommentMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const loadedEssays = loadEssays();
      const loadedFeedback = loadFeedback();
      setEssays(loadedEssays);
      setFeedback(loadedFeedback);
      if (loadedEssays.length > 0) {
        setSelectedEssayId((current) =>
          current && loadedEssays.some((entry) => entry.id === current)
            ? current
            : loadedEssays[0].id,
        );
        setEditedCopy((current) => current || loadedEssays[0].content);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const selectedEssay = useMemo(
    () => essays.find((essay) => essay.id === selectedEssayId),
    [essays, selectedEssayId],
  );

  const selectedEssayFeedback = useMemo(
    () => feedback.filter((entry) => entry.essayId === selectedEssayId),
    [feedback, selectedEssayId],
  );

  const handleSelectEssay = (essayId: string) => {
    const nextEssay = essays.find((essay) => essay.id === essayId);
    setSelectedEssayId(essayId);
    setEditedCopy(nextEssay?.content ?? "");
    setCommentMessage("");
    setStatus("");
  };

  const handleSubmitFeedback = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedEssay) {
      setStatus("Select an essay to comment on first.");
      return;
    }
    if (!editedCopy.trim()) {
      setStatus(
        "Please keep a copy of the essay before submitting your comment.",
      );
      return;
    }
    if (!commentMessage.trim()) {
      setStatus("Add a short message to explain your edits.");
      return;
    }

    const newFeedback: EssayFeedback = {
      id: generateId(),
      essayId: selectedEssay.id,
      editedContent: editedCopy.trim(),
      message: commentMessage.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextFeedback = [newFeedback, ...feedback];
    saveFeedback(nextFeedback);
    setFeedback(nextFeedback);
    setCommentMessage("");
    setStatus("Your edited copy and message were saved.");
  };

  if (!toolModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Essay library not found
          </h1>
          <p className="mt-4 text-slate-600">
            The Essay Feedback tool could not be loaded. Return to the tools
            directory to continue.
          </p>
          <Link
            href="/tools"
            className="mt-6 inline-flex rounded-full bg-amber-700 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-800"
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
      instructions="Choose any submitted essay, edit a copy freely, and attach a message explaining your feedback. The edited version appears under the original essay."
    >
      <div className="space-y-8 p-6">
        <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-100 via-white to-slate-50 p-6 shadow-xl shadow-amber-100/40">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                Essay Library
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                Choose an essay to comment on
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                All submitted essays are saved here. Pick one to edit a copy and
                leave your feedback.
              </p>
            </div>
            <Link
              href={toolModule.config.route}
              className="inline-flex items-center justify-center rounded-full bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 transition"
            >
              Back to Essay Feedback
            </Link>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Submitted Essays
                </h3>
                <p className="text-sm text-slate-500">
                  Select any essay to begin your review.
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                {essays.length}
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {essays.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
                  No essays have been submitted yet. Add one first from the main
                  Essay Feedback page.
                </div>
              ) : (
                essays.map((entry) => {
                  const count = feedback.filter(
                    (item) => item.essayId === entry.id,
                  ).length;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleSelectEssay(entry.id)}
                      className={`w-full rounded-3xl border px-4 py-4 text-left transition ${
                        entry.id === selectedEssayId
                          ? "border-amber-300 bg-amber-50 shadow-sm"
                          : "border-slate-200 bg-white hover:border-amber-200 hover:bg-amber-50"
                      }`}
                    >
                      <p className="font-medium text-slate-900">
                        {entry.content.slice(0, 80) || "Untitled essay"}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{formatDate(new Date(entry.createdAt))}</span>
                        <span>{count} feedback</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Comment on Selected Essay
                </h3>
                <p className="text-sm text-slate-500">
                  Edit a copy of this essay freely and add a brief message
                  explaining your changes.
                </p>
              </div>
              <Button
                type="button"
                disabled={!selectedEssay}
                onClick={() => {
                  if (selectedEssay) {
                    setEditedCopy(selectedEssay.content);
                    setCommentMessage("");
                    setStatus("");
                  }
                }}
                variant="secondary"
              >
                Reset copy
              </Button>
            </div>

            {!selectedEssay ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-amber-50 p-6 text-sm text-slate-700">
                Select an essay from the list to view it and leave your
                feedback.
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Original essay
                  </label>
                  <div className="mt-3 rounded-3xl border border-slate-200 bg-amber-50 p-4 text-sm text-slate-800">
                    {selectedEssay.content}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Your edited copy
                  </label>
                  <textarea
                    value={editedCopy}
                    onChange={(event) => setEditedCopy(event.target.value)}
                    rows={10}
                    className="input mt-3 w-full min-h-[220px] resize-none rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Feedback message
                  </label>
                  <textarea
                    value={commentMessage}
                    onChange={(event) => setCommentMessage(event.target.value)}
                    rows={4}
                    className="input mt-3 w-full min-h-[120px] resize-none rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
                    placeholder="Explain your edits or offer suggestions for improvement."
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-amber-600 text-white hover:bg-amber-700 border-amber-600"
                  >
                    Submit Feedback
                  </Button>
                  {status && (
                    <p className="text-sm text-emerald-700">{status}</p>
                  )}
                </div>
              </form>
            )}

            {selectedEssay && selectedEssayFeedback.length > 0 && (
              <div className="mt-8">
                <h4 className="text-base font-semibold text-slate-900">
                  Saved Comments
                </h4>
                <div className="mt-4 space-y-4">
                  {selectedEssayFeedback.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                        <span>{formatDate(new Date(entry.createdAt))}</span>
                        <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700">
                          Edited copy
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-slate-700 whitespace-pre-line">
                        {entry.editedContent}
                      </p>
                      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Message
                        </p>
                        <p className="mt-2 text-sm text-slate-700 whitespace-pre-line">
                          {entry.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </ToolPageTemplate>
  );
}
