import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Accessibility
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Accessibility Statement
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Tools2Learn aims to be straightforward, readable, and usable for a
            wide range of learners.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-5 text-slate-700">
            <p>
              We are working to keep the interface clear, high-contrast, and
              easy to navigate with keyboard controls and screen readers.
            </p>
            <p>
              If you encounter a barrier while using the site, please let us
              know so we can continue improving the experience.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button variant="secondary">Report an Issue</Button>
          </Link>
          <Link href="/tools">
            <Button>Try the Tools</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
