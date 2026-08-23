import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Select } from "@/components/Select/Select";
import { Input } from "@/components/Input/Input";
import { Checkbox } from "@/components/Checkbox/Checkbox";

const RegistrationFormPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    agreeTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-md py-3 sm:py-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-2">Registration Form</h1>
      <p className="text-[var(--text-secondary)] mb-8">
        Create an account to get started.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />

        <div>
          <label className="block text-sm font-medium mb-1.5">Role</label>
          <Select
            options={[
              { value: "developer", label: "Developer" },
              { value: "designer", label: "Designer" },
              { value: "manager", label: "Product Manager" },
              { value: "other", label: "Other" },
            ]}
            value={formData.role}
            onChange={(value) => setFormData({ ...formData, role: value })}
            placeholder="Select your role"
          />
        </div>

        <Checkbox
          label="I agree to the Terms and Conditions"
          checked={formData.agreeTerms}
          onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
        />

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
        >
          <UserPlus size={16} />
          Create Account
        </button>
        {submitted && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">Your registration details are valid for this demo.</p>}
      </form>
    </div>
  );
};

export default RegistrationFormPage;
