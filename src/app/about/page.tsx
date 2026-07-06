/**
 * About Page - Information about Tools2Learn.
 */
import Link from "next/link";
import { getToolRegistry } from "@/lib/tool-registry";
import { initializeToolRegistry } from "@/lib/tool-registry.server";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default async function AboutPage() {
  await initializeToolRegistry();
  const registry = getToolRegistry();
  const tools = registry.getAll();
  const categories = registry.getCategories();

  return (
    <div className="about-page">
      <header className="page-header border-b border-gray-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Tools2Learn
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            A collection of practical, free study tools built for students who
            want to learn more effectively.
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-gray-900">
              About The Creators
            </h2>
            <Link
              href="/changelog"
              className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              View Changelog
            </Link>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>
              Tools2Learn was created by my friend and me with the clear
              objective of simplifying studying, making it more efficient and
              accessible to everybody.
            </p>
            <p>
              Tools2Learn also offers a welcoming community where students can
              connect, receive feedback, and chat with one another.
            </p>
            <p>
              Being students ourselves, we know how exhausting school can get at
              times. Constantly switching between websites and applications to
              find the right learning materials wastes time that students could
              have spent learning.
            </p>
            <p>
              This is why we came up with Tools2Learn–a completely free website
              where one can use a multitude of tools necessary for effective
              studying in just one place. All the tools available on this
              website have student-friendly interfaces that are useful and
              valuable for your learning process. All are also simple and built
              to help students complete their tasks without having to deal with
              the complexity of many study tools today.
            </p>
            <p>
              We believe that everyone should have access to high-quality
              learning resources, and our goal is to develop more effective
              tools to help students study more effectively and efficiently.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            By the Numbers
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card variant="bordered" padding="md" className="text-center">
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">
                  {tools.length}
                </p>
                <p className="text-gray-600">Tools Available</p>
              </CardContent>
            </Card>
            <Card variant="bordered" padding="md" className="text-center">
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">
                  {categories.length}
                </p>
                <p className="text-gray-600">Categories</p>
              </CardContent>
            </Card>
            <Card variant="bordered" padding="md" className="text-center">
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">
                  {tools.filter((t) => t.config.featured).length}
                </p>
                <p className="text-gray-600">Featured Tools</p>
              </CardContent>
            </Card>
            <Card variant="bordered" padding="md" className="text-center">
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">0</p>
                <p className="text-gray-600">Ads & Trackers</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Available Tool Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((category) => (
              <Card key={category.id} variant="bordered" padding="md">
                <CardContent>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl" aria-hidden="true">
                      {getCategoryIcon(category.icon)}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {category.description}
                      </p>
                      <p className="text-sm font-medium text-blue-600 mt-1">
                        {category.count} tool{category.count !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Technology</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>Tools2Learn is built with modern, reliable technology:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Next.js 15</strong> — React framework with App Router
              </li>
              <li>
                <strong>TypeScript</strong> — Type-safe development
              </li>
              <li>
                <strong>Tailwind CSS</strong> — Utility-first styling
              </li>
              <li>
                <strong>React 18</strong> — Component-based UI
              </li>
            </ul>
            <p>
              The plugin architecture makes it easy to add new tools. Each tool
              is a self-contained module with its own configuration, component,
              and optional settings. Tools automatically appear in the
              directory, search results, and category pages without manual
              updates.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Contributing
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              Have an idea for a new tool? Found a bug? Want to improve an
              existing tool?
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Open an issue on GitHub with your suggestion</li>
              <li>Submit a pull request with a new tool implementation</li>
              <li>Report bugs or usability issues</li>
              <li>Help translate tools to other languages</li>
            </ul>
            <p>
              The modular architecture means new tools can be added by creating
              a single folder with a configuration file and component — no
              changes to core application code required.
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center py-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-gray-600 mb-6">
            Explore all available tools and find what works for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/tools">
              <Button size="lg">Browse Tools</Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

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
