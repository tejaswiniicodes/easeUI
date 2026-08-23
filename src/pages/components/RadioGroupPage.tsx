import { useState } from "react";
import { RadioGroup, RadioItem } from "@/components/RadioGroup/RadioGroup";

const RadioGroupPage = () => {
  const [value, setValue] = useState("option1");

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Radio Group</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A set of checkable buttons where only one can be checked at a time.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Radio Group</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <RadioGroup value={value} onChange={setValue}>
              <RadioItem value="option1" label="Option 1" />
              <RadioItem value="option2" label="Option 2" />
              <RadioItem value="option3" label="Option 3" />
            </RadioGroup>
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              Selected: <span className="font-mono text-[var(--primary)]">{value}</span>
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Disabled</h2>
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <RadioGroup value="option1" onChange={() => {}}>
              <RadioItem value="option1" label="Enabled" />
              <RadioItem value="option2" label="Disabled" disabled />
            </RadioGroup>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RadioGroupPage;
