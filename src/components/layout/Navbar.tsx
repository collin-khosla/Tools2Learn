/**
 * Navbar Component - Main navigation with early-2000s aesthetic.
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getToolRegistry } from "@/lib/tool-registry";
import type { ToolModule } from "@/types/tool";

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<ToolModule[]>([]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const registry = getToolRegistry();
      const searchResults = registry.search(query);
      setResults(searchResults);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  const handleFocus = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const handleBlur = () => {
    // Delay to allow click on results
    setTimeout(() => setShowResults(false), 200);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tools", label: "Tools" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="navbar border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Tools2Learn Home"
          >
            <span className="text-2xl" aria-hidden="true">
              📚
            </span>
            <span className="font-bold text-lg text-gray-900">Tools2Learn</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="flex-1 max-w-md mx-6 relative" role="search">
            <label htmlFor="global-search" className="sr-only">
              Search tools
            </label>
            <input
              id="global-search"
              type="search"
              placeholder="Search tools"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="input w-full pl-10 pr-4"
              autoComplete="off"
              aria-expanded={showResults && results.length > 0}
              aria-controls="search-results"
              aria-autocomplete="list"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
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
            {showResults && results.length > 0 && (
              <ul
                id="search-results"
                className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-b-lg max-h-60 overflow-auto z-50"
                role="listbox"
              >
                {results.map((tool) => (
                  <li key={tool.config.id} role="option">
                    <Link
                      href={tool.config.route}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 transition-colors"
                      onClick={() => setShowResults(false)}
                    >
                      <span className="text-lg" aria-hidden="true">
                        {getToolIcon(tool.config.icon)}
                      </span>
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
            {showResults && results.length === 0 && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-b-lg px-3 py-2 z-50">
                <p className="text-sm text-gray-500">
                  No tools found for "{searchQuery}"
                </p>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            aria-label="Toggle menu"
            aria-expanded="false"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function getToolIcon(iconName: string): string {
  const ICON_MAP: Record<string, string> = {
    clock: "🕐",
    "file-text": "📇",
    "help-circle": "❓",
    calculator: "🧮",
    "flask-conical": "🧪",
    target: "🎯",
    languages: "🌐",
    book: "📚",
    pen: "✏️",
    tool: "🔧",
  };
  return ICON_MAP[iconName] || "🔧";
}
