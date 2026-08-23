import { useState } from "react";
import { Switch } from "@/components/Switch/Switch";

const SwitchPage = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Switch</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A toggle switch for binary on/off states.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Switch</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <Switch
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              label="Enable notifications"
            />
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              State: <span className="font-mono text-[var(--primary)]">{checked ? "On" : "Off"}</span>
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Disabled</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <Switch disabled label="Cannot toggle" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default SwitchPage;
