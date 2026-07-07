import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Privacy
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Tools2Learn is built to be simple, helpful, and respectful of your
            privacy.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-5 text-slate-700">
            <p>
              We do not sell your personal information. The site is designed to
              work primarily with browser-based interactions, and some tools may
              store information locally in your browser to preserve your
              experience.
            </p>
            <p>
              If you contact us through the site, we may use the information you
              provide only to respond to your message and improve the service.
            </p>
            <p>
              We encourage you to avoid submitting sensitive personal data in
              public tool inputs, especially in community or feedback spaces.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button variant="secondary">Contact Us</Button>
          </Link>
          <Link href="/tools">
            <Button>Explore Tools</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
