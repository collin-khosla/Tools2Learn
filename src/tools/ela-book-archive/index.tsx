"use client";

import { useEffect, useMemo, useState } from "react";
import { registerTool } from "@/lib/tool-registry";
import type { ToolModule } from "@/types/tool";

const STORAGE_KEY = "tools2learn-ela-book-archive-entries";

type ArchiveEntry = {
  id: string;
  title: string;
  author: string;
  focus: string;
  recommendation: string;
  rating: number;
  source: "promoted";
  createdAt: string;
};

function loadSavedEntries(): ArchiveEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as ArchiveEntry[];
  } catch {
    return [];
  }
}

export function ElaBookArchiveTool() {
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<ArchiveEntry[]>([]);
  const [sortBy, setSortBy] = useState<"rating" | "latest">("rating");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setEntries(loadSavedEntries());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const filteredBooks = useMemo(() => {
    const filterText = query.trim().toLowerCase();
    const results = entries.filter((book) =>
      [book.title, book.author, book.focus, book.recommendation]
        .join(" ")
        .toLowerCase()
        .includes(filterText),
    );

    return results.sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [entries, query, sortBy]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-blue-100 bg-blue-50 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
              ELA Book Archive
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Explore book analysis, themes, and ratings
            </h2>
          </div>
          <div className="max-w-sm w-full relative">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search archive entries..."
              className="input w-full border-blue-200 bg-white pl-11 pr-4"
            />
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
        <p className="mt-4 text-gray-700">
          This archive stays empty until a winning idea from the ELA Book
          Discussion poll is promoted. Once a theme, symbol, or insight wins, it
          will appear here as an official archive entry.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div>
              <p className="text-sm text-slate-500">Showing</p>
              <h3 className="text-xl font-semibold text-slate-900">
                {filteredBooks.length} archive entries
              </h3>
            </div>
            <div className="ml-auto min-w-[160px]">
              <label htmlFor="sortBy" className="sr-only">
                Sort by
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as "rating" | "latest")
                }
                className="input w-full"
              >
                <option value="rating">Top Rated</option>
                <option value="latest">Most Recent</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <article
                  key={book.id}
                  className="rounded-3xl border border-slate-200 p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">{book.author}</p>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {book.title}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                        {book.rating.toFixed(1)} ★
                      </span>
                      <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-500">
                        Promoted
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-600">
                    <strong>Themes:</strong> {book.focus}
                  </p>
                  <p className="mt-3 text-sm text-slate-700">
                    {book.recommendation}
                  </p>
                </article>
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-lg font-semibold text-slate-900">
                  The archive is currently empty.
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  Visit the ELA Book Discussion tool, vote on a poll winner, and
                  promote the winning theme, symbol, or insight into the
                  archive.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-900">How it works</h3>
        <ul className="mt-4 space-y-3 text-slate-700">
          <li>
            • Browse archived book notes by theme, symbol, and recommended
            reading.
          </li>
          <li>
            • Rate books and share your own recommendations with the community.
          </li>
          <li>
            • Promote discussion ideas into the archive to grow the resource
            library.
          </li>
        </ul>
      </section>
    </div>
  );
}

const toolModule: ToolModule = {
  config: {
    id: "ela-book-archive",
    name: "ELA Book Archive",
    description:
      "Browse annotated book notes, ratings, and recommendations from the ELA community.",
    longDescription:
      "A searchable archive for ELA book themes, symbols, character notes, and community-recommended readings. Use it to support essays and classroom discussions.",
    category: "writing",
    icon: "book-open",
    route: "/tools/ela-book-archive",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["ELA", "archive", "books", "themes", "symbols", "recommendations"],
    estimatedTime: 5,
    difficulty: "beginner",
  },
  component: ElaBookArchiveTool,
};

registerTool(toolModule);
export default toolModule;
