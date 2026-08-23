import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/Card/Card";
import { Button } from "@/components/Button/Button";
import ComponentPreview from "@/components/docs/ComponentPreview";

const CardPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Card</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A flexible container component for grouping related content and actions.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Card, CardHeader, CardTitle, CardContent, CardFooter } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Card */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Card</h2>
        <ComponentPreview
          title="Card with Header, Content, and Footer"
          description="A complete card with all sub-components"
          code={`<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>This is a card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here.</p>
  </CardContent>
  <CardFooter>
    <Button size="sm">Action</Button>
  </CardFooter>
</Card>`}
        >
          <div className="max-w-sm">
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>This is a card description</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-[var(--text-secondary)]">Card content goes here.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>
          </div>
        </ComponentPreview>
      </section>

      {/* Variants */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Variants</h2>
        <ComponentPreview
          title="Card Variants"
          description="Four visual styles for different contexts"
          code={`<Card variant="default">Default Card</Card>
<Card variant="elevated">Elevated Card</Card>
<Card variant="outline">Outline Card</Card>
<Card variant="ghost">Ghost Card</Card>`}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Default card with border</p>
              </CardContent>
            </Card>
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Elevated card with shadow</p>
              </CardContent>
            </Card>
            <Card variant="outline">
              <CardHeader>
                <CardTitle>Outline</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Outline card variant</p>
              </CardContent>
            </Card>
            <Card variant="ghost">
              <CardHeader>
                <CardTitle>Ghost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Ghost card variant</p>
              </CardContent>
            </Card>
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
                { prop: "variant", type: '"default" | "elevated" | "outline" | "ghost"', def: '"default"', desc: "Visual style variant" },
                { prop: "padding", type: '"none" | "sm" | "md" | "lg"', def: '"md"', desc: "Card padding" },
                { prop: "hover", type: "boolean", def: "true", desc: "Enable hover effects" },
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

export default CardPage;
