import { Avatar } from "@/components/Avatar/Avatar";
import ComponentPreview from "@/components/docs/ComponentPreview";

export default function AvatarPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Avatar</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          An avatar component with image support and fallback initials.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Avatar } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Avatar } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Usage */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Usage</h2>
        <ComponentPreview
          title="Avatar with Image and Fallback"
          description="Shows image when available, otherwise shows fallback initials"
          code={`<Avatar src="https://i.pravatar.cc/150?img=1" alt="User" fallback="SA" />
<Avatar fallback="JD" />
<Avatar src="invalid-url.jpg" fallback="MK" />`}
        >
          <div className="flex items-center gap-4">
            <Avatar src="https://i.pravatar.cc/150?img=1" alt="User" fallback="SA" />
            <Avatar fallback="JD" />
            <Avatar src="invalid-url.jpg" fallback="MK" />
          </div>
        </ComponentPreview>
      </section>

      {/* Sizes */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Sizes</h2>
        <ComponentPreview
          title="Avatar Sizes"
          description="Four sizes for different contexts"
          code={`<Avatar size="sm" fallback="SM" />
<Avatar size="md" fallback="MD" />
<Avatar size="lg" fallback="LG" />
<Avatar size="xl" fallback="XL" />`}
        >
          <div className="flex items-end gap-4">
            <div className="text-center">
              <Avatar size="sm" fallback="SM" />
              <p className="text-xs mt-2 text-[var(--text-muted)]">sm</p>
            </div>
            <div className="text-center">
              <Avatar size="md" fallback="MD" />
              <p className="text-xs mt-2 text-[var(--text-muted)]">md</p>
            </div>
            <div className="text-center">
              <Avatar size="lg" fallback="LG" />
              <p className="text-xs mt-2 text-[var(--text-muted)]">lg</p>
            </div>
            <div className="text-center">
              <Avatar size="xl" fallback="XL" />
              <p className="text-xs mt-2 text-[var(--text-muted)]">xl</p>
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
                { prop: "src", type: "string", def: "—", desc: "Image URL" },
                { prop: "fallback", type: "string", def: '"?"', desc: "Fallback initials" },
                { prop: "size", type: '"sm" | "md" | "lg" | "xl"', def: '"md"', desc: "Avatar size" },
                { prop: "alt", type: "string", def: '""', desc: "Image alt text" },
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
