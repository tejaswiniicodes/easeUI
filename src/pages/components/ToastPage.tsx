import { ToastProvider, useToast } from "@/components/Toast/Toast";
import ComponentPreview from "@/components/docs/ComponentPreview";

const ToastDemo = () => {
  const { toast } = useToast();

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Toast</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A succinct message that is displayed temporarily.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { ToastProvider, useToast } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { ToastProvider, useToast } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Variants */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Variants</h2>
        <ComponentPreview
          title="Toast Variants"
          description="Four color variants for different contexts"
          code={`<button onClick={() => toast({ title: "Default", description: "Default toast" })}>
  Default
</button>
<button onClick={() => toast({ variant: "success", title: "Success", description: "Success toast" })}>
  Success
</button>
<button onClick={() => toast({ variant: "warning", title: "Warning", description: "Warning toast" })}>
  Warning
</button>
<button onClick={() => toast({ variant: "destructive", title: "Error", description: "Error toast" })}>
  Error
</button>`}
        >
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => toast({ title: "Default", description: "This is a default toast" })}
              className="px-4 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-sm font-medium text-[var(--text)] hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              Default
            </button>
            <button
              onClick={() => toast({ variant: "success", title: "Success", description: "Action completed successfully" })}
              className="px-4 py-2 rounded-lg bg-[var(--success)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Success
            </button>
            <button
              onClick={() => toast({ variant: "warning", title: "Warning", description: "Please review your input" })}
              className="px-4 py-2 rounded-lg bg-[var(--warning)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Warning
            </button>
            <button
              onClick={() => toast({ variant: "destructive", title: "Error", description: "Something went wrong" })}
              className="px-4 py-2 rounded-lg bg-[var(--destructive)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Error
            </button>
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
                { prop: "title", type: "string", def: "—", desc: "Toast title" },
                { prop: "description", type: "string", def: "—", desc: "Toast description" },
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

const ToastPage = () => (
  <ToastProvider>
    <ToastDemo />
  </ToastProvider>
);

export default ToastPage;
