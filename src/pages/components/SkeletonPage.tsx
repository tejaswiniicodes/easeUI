import { Skeleton } from "@/components/Skeleton/Skeleton";
import ComponentPreview from "@/components/docs/ComponentPreview";

const SkeletonPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Skeleton</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A placeholder loading state for content.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Skeleton } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Skeleton } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic</h2>
        <ComponentPreview
          title="Skeleton Elements"
          description="Loading placeholders for text and avatars"
          code={`<Skeleton className="h-4 w-32" />
<Skeleton className="h-4 w-48" />
<Skeleton className="h-4 w-64" />
<Skeleton className="h-12 w-12 rounded-full" />`}
        >
          <div className="space-y-3 max-w-md">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-12 w-12 rounded-full" />
          </div>
        </ComponentPreview>
      </section>

      {/* Card Skeleton */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Card Skeleton</h2>
        <ComponentPreview
          title="Card Loading State"
          description="Skeleton layout for a card component"
          code={`<div className="p-4 border rounded-lg space-y-3">
  <div className="flex items-center gap-3">
    <Skeleton className="h-10 w-10 rounded-full" />
    <div className="space-y-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-3 w-32" />
    </div>
  </div>
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-3/4" />
</div>`}
        >
          <div className="p-4 border border-[var(--border)] rounded-lg space-y-3 max-w-sm">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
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
                { prop: "className", type: "string", def: "—", desc: "Custom CSS classes" },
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

export default SkeletonPage;
