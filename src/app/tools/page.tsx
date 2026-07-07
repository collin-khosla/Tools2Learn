/**
 * Tools Directory Page - Browse and search all study tools.
 */

"use client";

import "@/tools";
import { useMemo, useState } from "react";
import Link from "next/link";
import { getToolRegistry } from "@/lib/tool-registry";
import { ToolCard } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import type { ToolCategory } from "@/types/tool";

export default function ToolsDirectoryPage() {
  const registry = getToolRegistry();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ToolCategory | "all"
  >("all");
  const [sortBy, setSortBy] = useState<"name" | "category" | "featured">(
    "name",
  );
  const tools = useMemo(() => registry.getAll(), [registry]);
  const categories = useMemo(() => registry.getCategories(), [registry]);

  // Filter and sort tools
  const filteredTools = useMemo(() => {
    let result = [...tools];

    // Search filter
    if (searchQuery.trim()) {
      result = registry.search(searchQuery);
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (tool) => tool.config.category === selectedCategory,
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.config.name.localeCompare(b.config.name);
        case "category":
          return (
            a.config.category.localeCompare(b.config.category) ||
            a.config.name.localeCompare(b.config.name)
          );
        case "featured":
          return (
            (b.config.featured ? 1 : 0) - (a.config.featured ? 1 : 0) ||
            a.config.name.localeCompare(b.config.name)
          );
        default:
          return 0;
      }
    });

    return result;
  }, [tools, searchQuery, selectedCategory, sortBy, registry]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="tools-directory">
      {/* Page Header */}
      <header className="page-header border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tool Directory
          </h1>
          <p className="text-gray-600">
            Browse, search, and discover all available study tools
          </p>
        </div>
      </header>

      {/* Search & Filters */}
      <section className="filters-section bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="flex-1 relative">
              <label htmlFor="tool-search" className="sr-only">
                Search tools
              </label>
              <input
                id="tool-search"
                type="search"
                placeholder="Search tools by name, description, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input w-full pl-11 pr-4"
                autoComplete="off"
              />
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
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
              {/* Live search results */}
              {searchQuery.trim() && filteredTools.length > 0 && (
                <ul
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-b-lg max-h-64 overflow-auto z-50"
                  role="list"
                  aria-label="Search results"
                >
                  {filteredTools.map((tool) => (
                    <li key={tool.config.id}>
                      <Link
                        href={tool.config.route}
                        className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setSearchQuery("")}
                      >
                        <div>
                          <p className="font-medium text-gray-900 text-sm">
                            {tool.config.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {tool.config.category}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <Select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value as ToolCategory | "all")
                }
                options={[
                  { value: "all", label: "All Categories" },
                  ...categories.map((c) => ({ value: c.id, label: c.name })),
                ]}
                className="w-auto min-w-[180px]"
              />

              <Select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "name" | "category" | "featured")
                }
                options={[
                  { value: "name", label: "Sort: Name (A-Z)" },
                  { value: "category", label: "Sort: Category" },
                  { value: "featured", label: "Sort: Featured First" },
                ]}
                className="w-auto min-w-[180px]"
              />
            </div>
          </form>

          {/* Active filters display */}
          {(searchQuery || selectedCategory !== "all") && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-sm text-gray-500">Active filters:</span>
              {searchQuery && (
                <span className="filter-tag inline-flex items-center gap-1 px-2 py-1 text-sm bg-gray-100 text-gray-700 border border-gray-200">
                  Search: &quot;{searchQuery}&quot;
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="ml-1 hover:text-gray-500"
                    aria-label="Remove search filter"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="filter-tag inline-flex items-center gap-1 px-2 py-1 text-sm bg-gray-100 text-gray-700 border border-gray-200">
                  Category:{" "}
                  {categories.find((c) => c.id === selectedCategory)?.name}
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className="ml-1 hover:text-gray-500"
                    aria-label="Remove category filter"
                  >
                    ×
                  </button>
                </span>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Clear All
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="tools-grid-section py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">
              Showing <strong>{filteredTools.length}</strong> of{" "}
              <strong>{tools.length}</strong> tools
            </p>
          </div>

          {filteredTools.length === 0 ? (
            <div className="empty-state text-center py-16">
              <div className="text-4xl mb-4" aria-hidden="true">
                🔍
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                No tools found
              </h2>
              <p className="text-gray-500 mb-6">
                {searchQuery
                  ? `No tools match "${searchQuery}". Try a different search term.`
                  : selectedCategory !== "all"
                    ? `No tools in the "${categories.find((c) => c.id === selectedCategory)?.name}" category.`
                    : "No tools available yet."}
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.config.id}
                  tool={tool.config}
                  variant="default"
                />
              ))}
            </div>
          )}

          {/* Pagination placeholder for future */}
          {filteredTools.length > 12 && (
            <div className="mt-8 text-center text-sm text-gray-500">
              Showing first 12 of {filteredTools.length} results. Pagination
              coming soon.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
