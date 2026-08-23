import { useState } from "react";
import { Send } from "lucide-react";
import { Select } from "@/components/Select/Select";

import { Input } from "@/components/Input/Input";

const ContactFormPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl py-3 sm:py-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-2">Contact Form</h1>
      <p className="text-[var(--text-secondary)] mb-8">
        Get in touch with us. We'd love to hear from you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Subject</label>
          <Select
            options={[
              { value: "general", label: "General Inquiry" },
              { value: "support", label: "Technical Support" },
              { value: "feedback", label: "Feedback" },
              { value: "other", label: "Other" },
            ]}
            value={formData.subject}
            onChange={(value) => setFormData({ ...formData, subject: value })}
            placeholder="Select a subject"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Message</label>
          <textarea
            rows={5}
            placeholder="Your message..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--ring)] transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
        >
          <Send size={16} />
          Send Message
        </button>
        {submitted && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">Thanks — your contact request has been captured for this demo.</p>}
      </form>
    </div>
  );
};

export default ContactFormPage;
