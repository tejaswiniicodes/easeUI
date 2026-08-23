import { useState } from "react";
import { Checkbox } from "@/components/Checkbox/Checkbox";

const CheckboxPage = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Checkbox</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A toggleable checkbox for binary on/off states.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Checkbox</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <Checkbox
              label="I agree to the terms"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              State: <span className="font-mono text-[var(--primary)]">{checked ? "Checked" : "Unchecked"}</span>
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Indeterminate</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <Checkbox label="Indeterminate state" indeterminate />
          </div>
        </section>
      </div>
    </div>
  );
};

export default CheckboxPage;
