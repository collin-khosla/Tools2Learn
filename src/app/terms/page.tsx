import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Terms
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">
            Terms of Service
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            By using Tools2Learn, you agree to use the site responsibly for
            learning and collaboration.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-5 text-slate-700">
            <p>
              Tools2Learn provides educational tools for general study support.
              The content and tools on the site are intended for educational and
              informational purposes.
            </p>
            <p>
              Please use the tools respectfully and avoid submitting content
              that is abusive, harmful, or unlawful. We reserve the right to
              remove or restrict access to content that violates these
              expectations.
            </p>
            <p>
              These terms may be updated as the platform grows and new features
              are added.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button variant="secondary">Contact Us</Button>
          </Link>
          <Link href="/about">
            <Button>Learn More About Us</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
