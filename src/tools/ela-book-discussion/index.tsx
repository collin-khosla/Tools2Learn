"use client";

import { useEffect, useMemo, useState } from "react";
import { registerTool } from "@/lib/tool-registry";
import type { ToolModule, ToolProps } from "@/types/tool";

const STORAGE_KEY = "tools2learn-ela-book-discussions";
const ARCHIVE_STORAGE_KEY = "tools2learn-ela-book-archive-entries";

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
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as DiscussionMessage[];
  } catch {
    return [];
  }
}

function saveMessages(messages: DiscussionMessage[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

function promoteToArchive(message: DiscussionMessage, topic: DiscussionTopic) {
  if (typeof window === "undefined") return;

  const promotedEntry = {
    id: `promoted-${message.id}`,
    title: `${topic.title} — Community Perspective`,
    author: message.author || "Student Perspective",
    focus: topic.prompt,
    recommendation: message.message,
    rating: 4.3,
    source: "promoted",
    createdAt: new Date().toISOString(),
  };

  const stored = window.localStorage.getItem(ARCHIVE_STORAGE_KEY);
  const archiveEntries = stored ? (JSON.parse(stored) as unknown[]) : [];
  window.localStorage.setItem(
    ARCHIVE_STORAGE_KEY,
    JSON.stringify([promotedEntry, ...archiveEntries]),
  );
}

export function ElaBookDiscussionTool({ config }: ToolProps) {
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [messages, setMessages] = useState<DiscussionMessage[]>([]);
  const [bookTitle, setBookTitle] = useState("");
  const [name, setName] = useState("");
  const [perspective, setPerspective] = useState("");
  const [status, setStatus] = useState("");
  const [showTopicMenu, setShowTopicMenu] = useState(false);
  const [topicSearch, setTopicSearch] = useState("");

  useEffect(() => {
    setMessages(loadMessages());
  }, []);

  const selectedTopic = selectedTopicId
    ? TOPICS.find((topic) => topic.id === selectedTopicId)
    : undefined;

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    TOPICS.forEach((topic) => {
      counts[topic.id] = 0;
    });
    messages.forEach((message) => {
      counts[message.topicId] = (counts[message.topicId] ?? 0) + 1;
    });
    return counts;
  }, [messages]);

  const topTopics = useMemo(
    () =>
      [...TOPICS]
        .sort((a, b) => {
          const countA = topicCounts[a.id] ?? 0;
          const countB = topicCounts[b.id] ?? 0;
          if (countB !== countA) return countB - countA;
          return a.title.localeCompare(b.title);
        })
        .slice(0, 3),
    [topicCounts],
  );

  const filteredTopicMenu = useMemo(() => {
    const query = topicSearch.trim().toLowerCase();
    if (!query) return TOPICS;
    return TOPICS.filter((topic) =>
      [topic.title, topic.prompt].join(" ").toLowerCase().includes(query),
    );
  }, [topicSearch]);

  const topicMessages = useMemo(
    () => messages.filter((message) => message.topicId === selectedTopicId),
    [messages, selectedTopicId],
  );

  const sortedMessages = useMemo(
    () =>
      [...topicMessages].sort((a, b) =>
        b.votes === a.votes
          ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          : b.votes - a.votes,
      ),
    [topicMessages],
  );

  const topMessage = sortedMessages[0];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedTopicId) {
      setStatus("Please choose a book/topic before submitting a perspective.");
      return;
    }
    if (!bookTitle.trim()) {
      setStatus("Please enter the book title for your perspective.");
      return;
    }
    if (!name.trim() || !perspective.trim()) {
      setStatus("Please enter your name and a perspective before submitting.");
      return;
    }

    const newMessage: DiscussionMessage = {
      id: `msg-${Date.now()}`,
      topicId: selectedTopicId,
      bookTitle: bookTitle.trim(),
      author: name.trim(),
      message: perspective.trim(),
      votes: 0,
      promoted: false,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [newMessage, ...messages];
    setMessages(nextMessages);
    saveMessages(nextMessages);
    setBookTitle("");
    setName("");
    setPerspective("");
    setStatus("Your perspective was submitted successfully.");
  };

  const handleVote = (messageId: string) => {
    const nextMessages = messages.map((message) =>
      message.id === messageId
        ? { ...message, votes: message.votes + 1 }
        : message,
    );
    setMessages(nextMessages);
    saveMessages(nextMessages);
  };

  const handlePromote = () => {
    if (!selectedTopic) {
      setStatus("Please choose a book/topic before promoting a perspective.");
      return;
    }
    if (!topMessage) {
      setStatus("Add a perspective first to promote it to the archive.");
      return;
    }
    if (topMessage.promoted) {
      setStatus("This perspective has already been promoted.");
      return;
    }

    promoteToArchive(topMessage, selectedTopic);

    const nextMessages = messages.map((message) =>
      message.id === topMessage.id ? { ...message, promoted: true } : message,
    );
    setMessages(nextMessages);
    saveMessages(nextMessages);
    setStatus("The top perspective has been promoted to the ELA Book Archive.");
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-violet-100 bg-violet-50 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-700">
              ELA Discussion
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Share perspectives and vote on the best ideas
            </h2>
          </div>
        </div>
        <p className="mt-4 text-gray-700">
          Join book discussions on themes, symbols, characters, and structure.
          Submit your perspective, vote for the best ideas, and promote the
          strongest message into the archive.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                Discussion Topics
              </h3>
              <p className="text-sm text-slate-500">
                Browse the top three topics here, or open the full topic menu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTopicMenu((value) => !value)}
              className="inline-flex items-center justify-center rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-900 transition hover:bg-violet-100"
            >
              {showTopicMenu ? "Hide All Topics" : "View All Topics"}
            </button>
          </div>

          {showTopicMenu && (
            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    All Discussion Topics
                  </p>
                  <p className="text-sm text-slate-500">
                    Search and choose any topic to focus the discussion.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTopicMenu(false)}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  Close
                </button>
              </div>
              <div className="mt-4">
                <label htmlFor="topic-search" className="sr-only">
                  Search topics
                </label>
                <input
                  id="topic-search"
                  type="search"
                  value={topicSearch}
                  onChange={(event) => setTopicSearch(event.target.value)}
                  placeholder="Search discussion topics..."
                  className="input w-full border-slate-200 bg-white"
                />
              </div>
              <div className="mt-4 grid gap-3">
                {filteredTopicMenu.length > 0 ? (
                  filteredTopicMenu.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => {
                        setSelectedTopicId(topic.id);
                        setShowTopicMenu(false);
                      }}
                      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium text-slate-900">
                          {topic.title}
                        </p>
                        <span className="text-xs uppercase tracking-[0.22em] text-slate-500">
                          {topicCounts[topic.id] ?? 0} perspectives
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-500">
                        {topic.prompt}
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-600">
                    No topics match your search.
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-4 grid gap-3">
            {topTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(topic.id)}
                className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                  topic.id === selectedTopicId
                    ? "border-violet-400 bg-violet-100 text-violet-900"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{topic.title}</p>
                  <span className="text-xs uppercase tracking-[0.22em] text-slate-500">
                    {topicCounts[topic.id] ?? 0} perspectives
                  </span>
                </div>
                <p className="text-sm text-slate-500">{topic.prompt}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">Quick Poll</h3>
          <div className="mt-4 space-y-4">
            <p className="text-sm text-slate-500">Selected topic</p>
            <p className="text-lg font-semibold text-slate-900">
              {selectedTopic?.title ?? "No book selected yet"}
            </p>
            <p className="text-sm text-slate-700">
              {selectedTopic?.prompt ??
                "Open the topic menu and choose a book to start the discussion."}
            </p>
            {selectedTopic ? (
              topMessage ? (
                <div className="rounded-3xl bg-violet-100 p-4">
                  <p className="font-semibold text-violet-900">
                    Top perspective
                  </p>
                  <p className="mt-2 text-slate-700">{topMessage.message}</p>
                  <p className="mt-3 text-sm text-slate-600">
                    Votes: {topMessage.votes}
                  </p>
                  {topMessage.promoted && (
                    <p className="mt-2 text-sm font-semibold text-emerald-700">
                      Promoted to archive
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-600">
                  No perspectives yet for this topic.
                </p>
              )
            ) : null}
            <button
              type="button"
              onClick={handlePromote}
              disabled={!selectedTopic || !topMessage}
              className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white ${
                selectedTopic && topMessage
                  ? "bg-violet-700 hover:bg-violet-800"
                  : "bg-slate-300 cursor-not-allowed"
              }`}
            >
              Promote top perspective
            </button>
            {status && <p className="text-sm text-slate-600">{status}</p>}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-900">
          Submit Your Perspective
        </h3>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-900">
                Book title
              </span>
              <input
                value={bookTitle}
                onChange={(event) => setBookTitle(event.target.value)}
                className="input mt-2 w-full"
                placeholder="Enter the book title"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-900">
                Your name
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="input mt-2 w-full"
                placeholder="Enter your name"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-900">
                Your perspective
              </span>
              <textarea
                value={perspective}
                onChange={(event) => setPerspective(event.target.value)}
                className="input mt-2 w-full min-h-[140px] resize-none"
                placeholder="Share a thoughtful analysis or example for this topic"
              />
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Submit Perspective
          </button>
        </form>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-900">
          Topic Responses
        </h3>
        <div className="mt-4 space-y-4">
          {sortedMessages.length === 0 ? (
            <p className="text-sm text-slate-600">
              {selectedTopic
                ? "No perspectives have been submitted yet for this topic."
                : "Choose a book/topic to begin the discussion and see perspectives here."}
            </p>
          ) : (
            sortedMessages.map((message) => (
              <article
                key={message.id}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {message.author}
                    </p>
                    <p className="text-xs text-slate-500">
                      Book: {message.bookTitle}
                    </p>
                    <p className="text-sm text-slate-700 mt-2">
                      {message.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-white px-3 py-1 text-sm text-slate-700 border border-slate-200">
                      {message.votes} votes
                    </span>
                    <button
                      type="button"
                      onClick={() => handleVote(message.id)}
                      className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      Vote
                    </button>
                  </div>
                </div>
                {message.promoted && (
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-emerald-700">
                    Promoted
                  </p>
                )}
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

const toolModule: ToolModule = {
  config: {
    id: "ela-book-discussion",
    name: "ELA Book Discussion",
    description:
      "Discuss books, share analysis, and vote on the strongest perspectives for the archive.",
    longDescription:
      "A space to discuss themes, symbols, and character arcs in books. Students submit perspectives, and the winning ideas are added to the ELA Book Archive.",
    category: "writing",
    icon: "pen-tool",
    route: "/tools/ela-book-discussion",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["ELA", "discussion", "books", "themes", "symbols", "polls"],
    estimatedTime: 5,
    difficulty: "beginner",
  },
  component: ElaBookDiscussionTool,
};

registerTool(toolModule);
export default toolModule;
