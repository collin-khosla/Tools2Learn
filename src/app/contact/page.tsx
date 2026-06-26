/**
 * Contact Page - Get in touch with Tools2Learn.
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would send to an API endpoint
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });

    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="contact-page">
      <header className="page-header border-b border-gray-200 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Have questions, feedback, or suggestions? We'd love to hear from
            you.
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8">
          {/* Contact Form */}
          <Card variant="bordered" padding="lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Send a Message
            </h2>

            {status === "success" && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700">
                <p className="font-medium">Message sent successfully!</p>
                <p className="text-sm mt-1">
                  We'll get back to you as soon as possible.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setStatus("idle")}
                  className="mt-3"
                >
                  Send Another
                </Button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Your name"
                required
                disabled={status === "submitting"}
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="your@email.com"
                required
                disabled={status === "submitting"}
              />

              <Select
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                error={errors.subject}
                options={[
                  { value: "", label: "Select a topic" },
                  { value: "bug", label: "Bug Report" },
                  { value: "feature", label: "Feature Request" },
                  { value: "tool-suggestion", label: "New Tool Suggestion" },
                  { value: "feedback", label: "General Feedback" },
                  { value: "other", label: "Other" },
                ]}
                required
                disabled={status === "submitting"}
              />

              <Textarea
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                placeholder="Describe your issue, suggestion, or feedback in detail..."
                rows={6}
                required
                disabled={status === "submitting"}
              />

              <div className="pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </Card>

          {/* Alternative Contact Methods */}
          <Card variant="bordered" padding="lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Other Ways to Reach Us
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl" aria-hidden="true">
                  💬
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Discord Community
                  </h3>
                  <p className="text-gray-600">
                    Connect with others, ask for assignment help, study tips,
                    and permission to add archive content.
                  </p>
                  <a
                    href="https://discord.gg/mzUbc3ePG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm mt-1 inline-block"
                  >
                    Join Discord →
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl" aria-hidden="true">
                  📧
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600">For private inquiries</p>
                  <a
                    href="mailto:hello@tools2learn.com"
                    className="text-blue-600 hover:underline text-sm mt-1 inline-block"
                  >
                    hello@tools2learn.com
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* FAQ */}
          <Card variant="bordered" padding="lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Quick Answers
            </h2>
            <dl className="space-y-6">
              {FAQ_ITEMS.map((item, index) => (
                <div key={index}>
                  <dt className="font-semibold text-gray-900 mb-1">
                    {item.question}
                  </dt>
                  <dd className="text-gray-600">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </main>
    </div>
  );
}

const FAQ_ITEMS = [
  {
    question: "Is Tools2Learn really free?",
    answer:
      "Yes, completely. No subscriptions, no premium features, no hidden costs. All tools are free to use forever.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. All tools work without accounts. Your data is stored locally in your browser using localStorage.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. We don't collect, track, or store any personal data. Everything stays on your device. We don't use analytics, cookies, or third-party trackers.",
  },
  {
    question: "Can I suggest a new tool?",
    answer:
      "Absolutely! Use the form above or join our Discord community. We're always looking for new tool ideas that help students learn better.",
  },
  {
    question: "The tools aren't working on my device.",
    answer:
      "Tools2Learn requires a modern browser with JavaScript enabled. Try refreshing the page or using a different browser. If issues persist, let us know via the contact form.",
  },
  {
    question: "Can I use Tools2Learn offline?",
    answer:
      "Most tools work offline once loaded since they run entirely in your browser. However, you'll need an internet connection to initially load the site and for any future updates.",
  },
];
