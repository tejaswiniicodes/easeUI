import { Progress } from "@/components/Progress/Progress";
import ComponentPreview from "@/components/docs/ComponentPreview";

const ProgressPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Progress</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          Shows completion progress of a task or operation.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Progress } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Progress } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic</h2>
        <ComponentPreview
          title="Default Progress"
          description="Simple progress bar"
          code={`<Progress value={60} />`}
        >
          <div className="max-w-md">
            <Progress value={60} />
          </div>
        </ComponentPreview>
      </section>

      {/* With Label */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">With Label</h2>
        <ComponentPreview
          title="Progress with Label"
          description="Show percentage value"
          code={`<Progress value={72} showLabel />`}
        >
          <div className="max-w-md">
            <Progress value={72} showLabel />
          </div>
        </ComponentPreview>
      </section>

      {/* Variants */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Variants</h2>
        <ComponentPreview
          title="Progress Variants"
          description="Four color variants"
          code={`<Progress value={60} />
<Progress value={100} variant="success" />
<Progress value={45} variant="warning" />
<Progress value={20} variant="destructive" />`}
        >
          <div className="max-w-md space-y-4">
            <div>
              <p className="text-sm text-[var(--text-secondary)] mb-1">Default</p>
              <Progress value={60} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)] mb-1">Success</p>
              <Progress value={100} variant="success" />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)] mb-1">Warning</p>
              <Progress value={45} variant="warning" />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)] mb-1">Destructive</p>
              <Progress value={20} variant="destructive" />
            </div>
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
                { prop: "value", type: "number", def: "0", desc: "Progress value (0-100)" },
                { prop: "variant", type: '"default" | "success" | "warning" | "destructive"', def: '"default"', desc: "Visual style variant" },
                { prop: "showLabel", type: "boolean", def: "false", desc: "Show percentage label" },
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

export default ProgressPage;
