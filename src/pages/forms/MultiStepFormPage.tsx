import { useState } from "react";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import { Input } from "@/components/Input/Input";
import { Checkbox } from "@/components/Checkbox/Checkbox";
const steps = ["Personal Info", "Address", "Review"];
const MultiStepFormPage = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    agreeTerms: false,
  });
  const nextStep = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(0);
  };
  return (
    <div className="max-w-xl py-3 sm:py-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-2">Multi-Step Form</h1>
      <p className="text-[var(--text-secondary)] mb-8">
        Complete the form in multiple steps.
      </p>
      {/* Progress Steps */}
      <div className="mb-8 flex items-start">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex min-w-0 flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  i < step
                    ? "bg-[var(--success)] text-white"
                    : i === step
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--bg-tertiary)] text-[var(--text-muted)]"
                }`}
              >
                {i < step ? <Check size={18} /> : i + 1}
              </div>
              <span className="mt-2 text-center text-[10px] leading-4 text-[var(--text-secondary)] sm:text-xs">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-1 mt-4 h-1 min-w-3 flex-1 rounded sm:mx-2 ${
                  i < step ? "bg-[var(--success)]" : "bg-[var(--bg-tertiary)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        {/* Step 1: Personal Info */}
        {step === 0 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
            <Input
              label="First Name"
              placeholder="John"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        )}
        {/* Step 2: Address */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-lg font-semibold mb-4">Address Details</h2>
            <Input
              label="Street Address"
              placeholder="123 Main St"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="City"
                placeholder="New York"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
              <Input
                label="State"
                placeholder="NY"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              />
            </div>
            <Input
              label="ZIP Code"
              placeholder="10001"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
            />
          </div>
        )}
        {/* Step 3: Review */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-lg font-semibold mb-4">Review Your Information</h2>
            <div className="p-4 rounded-lg bg-[var(--bg-secondary)] space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Name:</span>
                <span className="font-medium">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Email:</span>
                <span className="font-medium">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Address:</span>
                <span className="font-medium">{formData.street}, {formData.city}, {formData.state} {formData.zipCode}</span>
              </div>
            </div>
            <Checkbox
              label="I confirm the information is correct"
              checked={formData.agreeTerms}
              onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
            />
          </div>
        )}
        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-[var(--border)]">
          <button
            type="button"
            onClick={prevStep}
            disabled={step === 0}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              step === 0
                ? "text-[var(--text-muted)] cursor-not-allowed"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            }`}
          >
            <ChevronLeft size={16} />
            Back
          </button>
          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center gap-1 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              Next
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              className="flex items-center gap-1 bg-[var(--success)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Check size={16} />
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
export default MultiStepFormPage;
