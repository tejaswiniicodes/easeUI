import { Alert } from "@/components/Alert/Alert";
import ComponentPreview from "@/components/docs/ComponentPreview";

const AlertPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Alert</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          Displays a callout for important information or notifications.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Alert } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Alert } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Variants */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Variants</h2>
        <ComponentPreview
          title="Alert Variants"
          description="Four color variants for different contexts"
          code={`<Alert variant="default">This is a default alert.</Alert>
<Alert variant="success">Success! Your action was completed.</Alert>
<Alert variant="warning">Warning: Please review your input.</Alert>
<Alert variant="destructive">Error: Something went wrong.</Alert>`}
        >
          <div className="space-y-3">
            <Alert variant="default">This is a default alert.</Alert>
            <Alert variant="success">Success! Your action was completed.</Alert>
            <Alert variant="warning">Warning: Please review your input.</Alert>
            <Alert variant="destructive">Error: Something went wrong.</Alert>
          </div>
        </ComponentPreview>
      </section>

      {/* With Title */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">With Title</h2>
        <ComponentPreview
          title="Alert with Title"
          description="Add a title for emphasis"
          code={`<Alert variant="success" title="Success">Your changes have been saved.</Alert>
<Alert variant="destructive" title="Error">Failed to update profile.</Alert>`}
        >
          <div className="space-y-3">
            <Alert variant="success" title="Success">Your changes have been saved.</Alert>
            <Alert variant="destructive" title="Error">Failed to update profile.</Alert>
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
                { prop: "variant", type: '"default" | "success" | "warning" | "destructive"', def: '"default"', desc: "Visual style variant" },
                { prop: "title", type: "string", def: "—", desc: "Alert title" },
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

export default AlertPage;
