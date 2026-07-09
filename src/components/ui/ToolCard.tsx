/**
 * ToolCard Component - Display card for study tools.
 * Used in homepage featured section and tool directory.
 */

import Link from "next/link";
import { ToolConfig } from "@/types/tool";
import { Card, CardContent, CardFooter } from "./Card";
import { Button } from "./Button";

interface ToolCardProps {
  tool: ToolConfig;
  variant?: "default" | "compact" | "featured";
  onClick?: () => void;
  href?: string;
}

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

function getIcon(iconName: string): string {
  return ICON_MAP[iconName] || "🔧";
}

const CATEGORY_LABELS: Record<string, string> = {
  study: "Study",
  writing: "Writing",
  math: "Math",
  science: "Science",
  productivity: "Productivity",
  "test-prep": "Test Prep",
  language: "Language",
  other: "Other",
};

export function ToolCard({
  tool,
  variant = "default",
  onClick,
}: ToolCardProps) {
  const icon = getIcon(tool.icon);
  const categoryLabel = CATEGORY_LABELS[tool.category] || tool.category;

  if (variant === "compact") {
    return (
      <Link
        href={tool.route}
        onClick={onClick}
        className="tool-card-compact block p-4 rounded-3xl border border-slate-200 bg-slate-50 hover:border-sky-300 hover:bg-sky-50 transition-colors"
      >
        <div className="flex items-start gap-3">
          <span className="tool-icon text-2xl" aria-hidden="true">
            {icon}
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{tool.name}</h3>
            <p className="text-sm text-gray-500 truncate mt-0.5">
              {tool.description}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="category-badge text-xs px-2 py-0.5 bg-gray-100 text-gray-600 border border-gray-200">
                {categoryLabel}
              </span>
              {tool.featured && (
                <span className="featured-badge text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 border border-yellow-200">
                  Featured
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Card
        variant="bordered"
        padding="md"
        className="tool-card-featured h-full flex flex-col bg-gradient-to-br from-sky-50 via-white to-amber-50"
      >
        <div
          className="tool-card-icon text-4xl mb-3 rounded-full bg-white/90 p-4 shadow-sm"
          aria-hidden="true"
        >
          {icon}
        </div>
        <CardContent className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {tool.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3">{tool.description}</p>
          {tool.longDescription && (
            <p className="text-gray-500 text-sm line-clamp-2">
              {tool.longDescription}
            </p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <div className="flex items-center gap-2 w-full">
            <span className="category-badge text-xs px-2 py-1 bg-gray-100 text-gray-600 border border-gray-200">
              {categoryLabel}
            </span>
            {tool.beta && (
              <span className="beta-badge text-xs px-2 py-1 bg-blue-100 text-blue-700 border border-blue-200">
                Beta
              </span>
            )}
            {tool.difficulty && (
              <span className="difficulty-badge text-xs px-2 py-1 bg-gray-100 text-gray-600 border border-gray-200">
                {tool.difficulty}
              </span>
            )}
          </div>
          {onClick ? (
            <Button variant="primary" className="w-full" onClick={onClick}>
              Open Tool
            </Button>
          ) : (
            <Link
              href={tool.route}
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
            >
              Open Tool
            </Link>
          )}
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card
      variant="bordered"
      padding="md"
      className="tool-card h-full flex flex-col bg-slate-50"
    >
      <div className="tool-card-header flex items-start gap-3 mb-3">
        <span className="tool-icon text-3xl" aria-hidden="true">
          {icon}
        </span>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{tool.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{tool.description}</p>
        </div>
      </div>
      <CardContent className="flex-1">
        {tool.tags && tool.tags.length > 0 && (
          <div className="tool-tags flex flex-wrap gap-1 mb-3">
            {tool.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="tag text-xs px-2 py-0.5 bg-gray-100 text-gray-600 border border-gray-200"
              >
                {tag}
              </span>
            ))}
            {tool.tags.length > 4 && (
              <span className="tag text-xs px-2 py-0.5 bg-gray-100 text-gray-500 border border-gray-200">
                +{tool.tags.length - 4}
              </span>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="category-badge text-xs px-2 py-1 bg-gray-100 text-gray-600 border border-gray-200">
            {categoryLabel}
          </span>
          {tool.featured && (
            <span className="featured-badge text-xs px-2 py-1 bg-yellow-100 text-yellow-700 border border-yellow-200">
              Featured
            </span>
          )}
          {tool.beta && (
            <span className="beta-badge text-xs px-2 py-1 bg-blue-100 text-blue-700 border border-blue-200">
              Beta
            </span>
          )}
        </div>
        {onClick ? (
          <Button variant="primary" className="w-full" onClick={onClick}>
            Open Tool
          </Button>
        ) : (
          <Link
            href={tool.route}
            className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
          >
            Open Tool
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}