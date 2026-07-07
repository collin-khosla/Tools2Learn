import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Help
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Help Center
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Need help using a tool or navigating the site? Start here.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-5 text-slate-700">
            <p>
              You can browse the full tool directory to find the right resource,
              then open a tool to begin using it immediately.
            </p>
            <p>
              If something is unclear or you want to share feedback, the contact
              page is the best place to reach out.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/tools">
            <Button>Open Tool Directory</Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary">Get Support</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
