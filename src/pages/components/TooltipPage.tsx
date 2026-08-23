import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";
import ComponentPreview from "@/components/docs/ComponentPreview";

export default function TooltipPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Tooltip</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A tooltip with GSAP-powered animations that appears on hover.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Tooltip } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Tooltip } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Usage */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Usage</h2>
        <ComponentPreview
          title="Tooltip Positions"
          description="Tooltips can be placed in 4 positions"
          code={`<Tooltip tooltipContent="Top tooltip" position="top">
  <Button>Hover Top</Button>
</Tooltip>
<Tooltip tooltipContent="Bottom tooltip" position="bottom">
  <Button>Hover Bottom</Button>
</Tooltip>
<Tooltip tooltipContent="Left tooltip" position="left">
  <Button>Hover Left</Button>
</Tooltip>
<Tooltip tooltipContent="Right tooltip" position="right">
  <Button>Hover Right</Button>
</Tooltip>`}
        >
          <div className="flex flex-wrap gap-4">
            <Tooltip tooltipContent="Top tooltip" position="top">
              <Button>Hover Top</Button>
            </Tooltip>
            <Tooltip tooltipContent="Bottom tooltip" position="bottom">
              <Button>Hover Bottom</Button>
            </Tooltip>
            <Tooltip tooltipContent="Left tooltip" position="left">
              <Button>Hover Left</Button>
            </Tooltip>
            <Tooltip tooltipContent="Right tooltip" position="right">
              <Button>Hover Right</Button>
            </Tooltip>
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
                { prop: "tooltipContent", type: "ReactNode", def: "—", desc: "Tooltip content" },
                { prop: "position", type: '"top" | "bottom" | "left" | "right"', def: '"top"', desc: "Tooltip position" },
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
}
