/**
 * Homepage - Tools2Learn main landing page.
 */

import Link from "next/link";
import { getToolRegistry } from "@/lib/tool-registry";
import { initializeToolRegistry } from "@/lib/tool-registry.server";
import { ToolCard } from "@/components/ui";
import { Button } from "@/components/ui/Button";

export default async function HomePage() {
  await initializeToolRegistry();
  const registry = getToolRegistry();
  const featuredTools = registry.getFeatured();
  const categories = registry.getCategories();

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero border-b border-gray-200 bg-gradient-to-br from-sky-100 via-white to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Smart Tools for Better Learning
            </h1>
            <p className="text-lg sm:text-xl text-slate-700 mb-4 leading-relaxed">
              Study smarter with practical tools designed to help students
              learn, practice, and succeed.
            </p>
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
              Explore ELA book archives, peer essay feedback, discussion spaces,
              and study resources in one free student hub.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/tools">
                <Button size="lg" className="w-auto sm:w-auto">
                  Explore All Tools
                </Button>
              </Link>
              <Link href="/tools?featured=true">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-auto sm:w-auto"
                >
                  Featured Tools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      {featuredTools.length > 0 && (
        <section className="featured-tools py-16 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Featured Tools
              </h2>
              <p className="text-gray-600">
                Our most popular tools to get you started
              </p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTools.map((tool) => (
                <ToolCard
                  key={tool.config.id}
                  tool={tool.config}
                  variant="featured"
                />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/tools">
                <Button variant="secondary" size="lg">
                  View All Tools →
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ELA Community Section */}
      <section className="community-showcase py-16 bg-gradient-to-r from-violet-50 via-white to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Community Hub
            </h2>
            <p className="text-gray-600">
              Share book insights, vote on discussion ideas, and submit essays
              for feedback.
            </p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Book Archive",
                description:
                  "Store notes on themes, symbols, and recommendations for books in one searchable archive.",
                icon: "📚",
              },
              {
                title: "Book Discussions",
                description:
                  "Discuss unique books with peers and help promote the best analysis into the archive.",
                icon: "💬",
              },
              {
                title: "Essay Feedback",
                description:
                  "Post your essays for peer review and improve your writing with real student suggestions.",
                icon: "📝",
              },
              {
                title: "Tool Suggestions",
                description:
                  "Share ideas for new study tools and help shape what comes next in Tools2Learn.",
                icon: "⭐",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="text-4xl mb-4" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="categories py-16 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Browse by Category
              </h2>
              <p className="text-gray-600">
                Find tools organized by subject and purpose
              </p>
            </header>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/tools?category=${category.id}`}
                  className="category-card block p-6 border border-gray-200 hover:border-blue-300 hover:bg-gray-50 transition-colors text-center"
                >
                  <div
                    className="category-icon text-4xl mb-3"
                    aria-hidden="true"
                  >
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {category.description}
                  </p>
                  <span className="text-sm font-medium text-blue-600">
                    {category.count} tool{category.count !== 1 ? "s" : ""}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Tools2Learn Section */}
      <section className="why-tools py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Why Tools2Learn?
            </h2>
            <p className="text-gray-600">
              Built for students, by people who understand learning
            </p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_FEATURES.map((feature, index) => (
              <article
                key={index}
                className="feature-card p-6 border border-gray-200"
              >
                <div className="feature-icon text-3xl mb-3" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Study Smarter?
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of students using Tools2Learn to improve their grades
            and save time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/tools">
              <Button size="lg">Start Learning Free</Button>
            </Link>
            <Link href="/about">
              <Button variant="secondary" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const WHY_FEATURES = [
  {
    icon: "📘",
    title: "Community-Driven",
    description:
      "Students can share insights, vote on discussions, and help build the archive together.",
  },
  {
    icon: "🧠",
    title: "Built for Learning",
    description:
      "Tools are designed to support study habits without overwhelming you with clutter.",
  },
  {
    icon: "🤝",
    title: "Peer Feedback",
    description:
      "Get suggestions from other learners and improve essays, book analysis, and study strategies.",
  },
  {
    icon: "🌱",
    title: "Always Improving",
    description:
      "New tools and study resources are added based on what students ask for most.",
  },
];

function getCategoryIcon(iconName: string): string {
  const ICON_MAP: Record<string, string> = {
    "book-open": "📚",
    "pen-tool": "✏️",
    calculator: "🧮",
    "flask-conical": "🧪",
    clock: "⏱️",
    target: "🎯",
    languages: "🌐",
    tool: "🔧",
  };
  return ICON_MAP[iconName] || "🔧";
}
