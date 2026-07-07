import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Blog
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Study Tips and Updates
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            A simple space for learning updates, study advice, and product news.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-5 text-slate-700">
            <p>
              This section is being prepared for future study tips, launches,
              and updates from the Tools2Learn team.
            </p>
            <p>
              In the meantime, you can explore the tool directory or visit the
              about page to learn more about the platform.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/tools">
            <Button>Browse Tools</Button>
          </Link>
          <Link href="/about">
            <Button variant="secondary">About Tools2Learn</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
