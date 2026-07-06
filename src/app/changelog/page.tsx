import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Changelog
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Tools2Learn Release History
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            A simple record of the platform&apos;s growth as new tools and
            learning experiences are added over time.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Version 1.0
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Initial launch
              </h2>
            </div>
            <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              Released
            </span>
          </div>

          <div className="mt-6 space-y-4 text-slate-700">
            <p>
              Version 1.0 introduces the first full version of Tools2Learn as a
              centralized space for practical study support.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Launched a clear tool directory so visitors can quickly browse
                available study resources.
              </li>
              <li>
                Added a flexible set of interactive tools designed to support
                writing, discussion, and idea sharing in one place.
              </li>
              <li>
                Built a simple, student-friendly experience with accessible
                navigation and straightforward actions.
              </li>
              <li>
                Introduced feedback and community-style workflows to help users
                submit, review, and improve their work over time.
              </li>
              <li>
                Established a foundation for future expansion into more
                subjects, tools, and learning experiences.
              </li>
            </ul>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/about">
            <Button variant="secondary">Back to About</Button>
          </Link>
          <Link href="/tools">
            <Button>Browse Tools</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
