import { Search, Mail, Lock } from "lucide-react";
import { Input } from "@/components/Input/Input";
import { PasswordInput } from "@/components/Input/PasswordInput";
import ComponentPreview from "@/components/docs/ComponentPreview";

const InputPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Input</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A collection of input components with various styles and features.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Input, PasswordInput, NumberInput, Textarea } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Input, PasswordInput, NumberInput, Textarea } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Input */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Input</h2>
        <ComponentPreview
          title="Default Input"
          description="A simple text input with label and placeholder"
          code={`<Input label="Email" placeholder="your@email.com" />
<Input label="With Hint" placeholder="Enter something" hint="This is a hint" />
<Input label="Error" placeholder="Enter value" error="This field is required" />`}
        >
          <div className="max-w-sm space-y-4">
            <Input label="Email" placeholder="your@email.com" />
            <Input label="With Hint" placeholder="Enter something" hint="This is a hint" />
            <Input label="Error" placeholder="Enter value" error="This field is required" />
          </div>
        </ComponentPreview>
      </section>

      {/* Sizes */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Sizes</h2>
        <ComponentPreview
          title="Input Sizes"
          description="Three sizes for different contexts"
          code={`<Input label="Small" inputSize="sm" placeholder="Small input" />
<Input label="Medium" inputSize="md" placeholder="Medium input" />
<Input label="Large" inputSize="lg" placeholder="Large input" />`}
        >
          <div className="max-w-sm space-y-4">
            <Input label="Small" inputSize="sm" placeholder="Small input" />
            <Input label="Medium" inputSize="md" placeholder="Medium input" />
            <Input label="Large" inputSize="lg" placeholder="Large input" />
          </div>
        </ComponentPreview>
      </section>

      {/* Password Input */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Password Input</h2>
        <ComponentPreview
          title="Password with Toggle"
          description="Secure password input with show/hide toggle"
          code={`<PasswordInput label="Password" placeholder="Enter password" />`}
        >
          <div className="max-w-sm">
            <PasswordInput label="Password" placeholder="Enter password" />
          </div>
        </ComponentPreview>
      </section>

      {/* With Icons */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">With Icons</h2>
        <ComponentPreview
          title="Icon Inputs"
          description="Add icons to enhance input context"
          code={`<Input label="Search" placeholder="Search..." leftIcon={<Search size={16} />} />
<Input label="Email" placeholder="Enter email" leftIcon={<Mail size={16} />} />
<Input label="Password" type="password" placeholder="Enter password" leftIcon={<Lock size={16} />} />`}
        >
          <div className="max-w-sm space-y-4">
            <Input label="Search" placeholder="Search..." leftIcon={<Search size={16} />} />
            <Input label="Email" placeholder="Enter email" leftIcon={<Mail size={16} />} />
            <Input label="Password" type="password" placeholder="Enter password" leftIcon={<Lock size={16} />} />
          </div>
        </ComponentPreview>
      </section>

      {/* Props */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Props</h2>
        <div className="rounded-xl border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border)]">
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Prop</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Type</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Default</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { prop: "label", type: "string", def: "—", desc: "Input label text" },
                { prop: "inputSize", type: '"sm" | "md" | "lg"', def: '"md"', desc: "Input size" },
                { prop: "variant", type: '"default" | "underline" | "filled"', def: '"default"', desc: "Visual style" },
                { prop: "error", type: "string", def: "—", desc: "Error message" },
                { prop: "hint", type: "string", def: "—", desc: "Helper text" },
                { prop: "leftIcon", type: "ReactNode", def: "—", desc: "Icon on the left" },
                { prop: "rightIcon", type: "ReactNode", def: "—", desc: "Icon on the right" },
              ].map((row) => (
                <tr key={row.prop} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-[var(--primary)]">{row.prop}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-secondary)]">{row.type}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-muted)]">{row.def}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default InputPage;
