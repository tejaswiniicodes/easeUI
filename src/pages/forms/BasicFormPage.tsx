import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";

type Values = { name: string; email: string; message: string };

export default function BasicFormPage() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState<Values | null>(null);
  const [errors, setErrors] = useState<Partial<Values>>({});

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Values> = {};
    if (!values.name.trim()) nextErrors.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = "Enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Add a short message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(values);
  };

  return (
    <div className="max-w-xl py-3 sm:py-6">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Basic Form</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">A compact validation example with clear error and success states.</p>
      </header>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <form onSubmit={submit} className="space-y-5" noValidate>
          <Input label="Name" value={values.name} error={errors.name} onChange={(event) => setValues({ ...values, name: event.target.value })} placeholder="John Doe" />
          <Input label="Email" type="email" value={values.email} error={errors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} placeholder="john@example.com" />
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--text)]">Message</label>
            <textarea id="message" value={values.message} onChange={(event) => setValues({ ...values, message: event.target.value })} className={`min-h-28 w-full rounded-lg border bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)] ${errors.message ? "border-[var(--destructive)]" : "border-[var(--border)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--ring)]"}`} placeholder="Your message..." />
            {errors.message && <p className="mt-1.5 text-xs text-[var(--destructive)]">{errors.message}</p>}
          </div>
          <Button type="submit">Submit message</Button>
        </form>
        {submitted && <div role="status" className="mt-5 flex gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"><CheckCircle2 className="shrink-0" size={18} /><span>Thanks, {submitted.name}. Your message is ready to send.</span></div>}
      </div>
    </div>
  );
}
