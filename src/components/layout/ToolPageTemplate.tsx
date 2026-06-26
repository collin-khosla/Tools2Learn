/**
 * ToolPageTemplate - Reusable template for individual tool pages.
 * Provides consistent structure: header, tool interface, instructions, related tools.
 */

"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ToolConfig } from "@/types/tool";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getToolRegistry } from "@/lib/tool-registry";

// Ensure tools are registered
import "@/tools";

interface ToolPageTemplateProps {
  tool: ToolConfig;
  children: ReactNode;
  instructions?: ReactNode;
  relatedTools?: ToolConfig[];
}

export function ToolPageTemplate({
  tool,
  children,
  instructions,
  relatedTools,
}: ToolPageTemplateProps) {
  const registry = getToolRegistry();
  const allTools = registry.getAll();
  const autoRelatedTools =
    relatedTools ||
    allTools
      .filter(
        (t) => t.config.category === tool.category && t.config.id !== tool.id,
      )
      .slice(0, 3)
      .map((t) => t.config);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/tools" className="hover:text-blue-600">
              Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-900 font-medium" aria-current="page">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Header */}
      <header className="tool-page-header mb-8">
        <div className="flex items-start gap-4">
          <div className="tool-icon-large text-5xl" aria-hidden="true">
            {getToolIcon(tool.icon)}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {tool.name}
            </h1>
            <p className="text-lg text-gray-600">
              {tool.longDescription || tool.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 border border-gray-200">
                {getCategoryLabel(tool.category)}
              </span>
              {tool.featured && (
                <span className="px-3 py-1 text-sm bg-yellow-100 text-yellow-700 border border-yellow-200">
                  Featured
                </span>
              )}
              {tool.beta && (
                <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 border border-blue-200">
                  Beta
                </span>
              )}
              {tool.difficulty && (
                <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 border border-gray-200">
                  {tool.difficulty}
                </span>
              )}
              {tool.estimatedTime && (
                <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 border border-gray-200">
                  ~{tool.estimatedTime} min
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Tool Area */}
        <div className="lg:col-span-2">
          <div className="tool-interface bg-white border border-gray-200">
            {children}
          </div>

          {/* Instructions */}
          {instructions && (
            <section className="tool-instructions mt-8">
              <Card variant="bordered" padding="md">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  How to Use
                </h2>
                <div className="prose prose-sm max-w-none text-gray-600">
                  {instructions}
                </div>
              </Card>
            </section>
          )}
        </div>

        {/* Sidebar - Related Tools */}
        <aside className="tool-sidebar space-y-6">
          {/* Related Tools */}
          {autoRelatedTools.length > 0 && (
            <Card variant="bordered" padding="md">
              <h3 className="font-semibold text-gray-900 mb-4">
                Related Tools
              </h3>
              <ul className="space-y-3" role="list">
                {autoRelatedTools.map((relatedTool) => (
                  <li key={relatedTool.id}>
                    <Link
                      href={relatedTool.route}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition-colors"
                    >
                      <span className="text-xl" aria-hidden="true">
                        {getToolIcon(relatedTool.icon)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">
                          {relatedTool.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {relatedTool.description}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Quick Actions */}
          <Card variant="bordered" padding="md">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button
                variant="secondary"
                className="w-full justify-start"
                onClick={() => window.history.back()}
              >
                ← Back to Tools
              </Button>
              <Link
                href="/contact"
                className="btn btn-secondary w-full justify-start inline-flex"
              >
                Provide Feedback
              </Link>
            </div>
          </Card>
        </aside>
      </div>
    </div>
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

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    study: "Study",
    writing: "Writing",
    math: "Math",
    science: "Science",
    productivity: "Productivity",
    "test-prep": "Test Prep",
    language: "Language",
    other: "Other",
  };
  return labels[category] || category;
}
