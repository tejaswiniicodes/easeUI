import { useState } from "react";
import { Select } from "@/components/Select/Select";

const SelectPage = () => {
  const [value, setValue] = useState("");

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Select</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A custom select dropdown with search, icons, and keyboard navigation.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Select</h2>
          <div className="max-w-sm">
            <Select
              options={[
                { value: "apple", label: "Apple" },
                { value: "banana", label: "Banana" },
                { value: "cherry", label: "Cherry" },
                { value: "date", label: "Date" },
              ]}
              value={value}
              onChange={setValue}
              placeholder="Select a fruit"
            />
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Disabled</h2>
          <div className="max-w-sm">
            <Select
              options={[{ value: "disabled", label: "Cannot select" }]}
              disabled
              placeholder="Disabled select"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default SelectPage;
