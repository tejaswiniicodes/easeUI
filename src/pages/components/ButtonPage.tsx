import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/Button/Button";
import ComponentPreview from "@/components/docs/ComponentPreview";

const ButtonPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Button</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A versatile button component with multiple variants, sizes, and GSAP animations.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Button } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Button } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Variants */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Variants</h2>
        <ComponentPreview
          title="Button Variants"
          description="Choose from 6 built-in variants"
          code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="success">Success</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* Sizes */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Sizes</h2>
        <ComponentPreview
          title="Button Sizes"
          description="Three sizes for different use cases"
          code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* With Icons */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">With Icons</h2>
        <ComponentPreview
          title="Icon Buttons"
          description="Add icons to the left or right of button text"
          code={`<Button icon={<Mail size={16} />}>Send Email</Button>
<Button iconRight={<ArrowRight size={16} />}>Next Step</Button>`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={<Mail size={16} />}>Send Email</Button>
            <Button iconRight={<ArrowRight size={16} />}>Next Step</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* GSAP Animations */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">GSAP Animations</h2>
        <ComponentPreview
          title="Entrance Animations"
          description="Built-in GSAP entrance animations"
          code={`<Button animation="fadeIn">Fade In</Button>
<Button animation="scaleIn">Scale In</Button>
<Button animation="slideUp">Slide Up</Button>
<Button animation="bounceIn">Bounce In</Button>`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button animation="fadeIn">Fade In</Button>
            <Button animation="scaleIn">Scale In</Button>
            <Button animation="slideUp">Slide Up</Button>
            <Button animation="bounceIn">Bounce In</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* Hover Animations */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Hover Animations</h2>
        <ComponentPreview
          title="Interactive Hover Effects"
          description="GSAP-powered hover animations"
          code={`<Button hoverAnimation="jiggle">Jiggle</Button>
<Button hoverAnimation="scale">Scale</Button>
<Button hoverAnimation="bounce">Bounce</Button>`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button hoverAnimation="jiggle">Jiggle</Button>
            <Button hoverAnimation="scale">Scale</Button>
            <Button hoverAnimation="bounce">Bounce</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* Props Table */}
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
                { prop: "variant", type: '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "success"', def: '"primary"', desc: "Visual style variant" },
                { prop: "size", type: '"sm" | "md" | "lg"', def: '"md"', desc: "Button size" },
                { prop: "animation", type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"', def: '"none"', desc: "GSAP entrance animation" },
                { prop: "hoverAnimation", type: '"jiggle" | "scale" | "bounce" | "none"', def: '"none"', desc: "GSAP hover animation" },
                { prop: "icon", type: "ReactNode", def: "—", desc: "Icon element on the left" },
                { prop: "iconRight", type: "ReactNode", def: "—", desc: "Icon element on the right" },
                { prop: "disabled", type: "boolean", def: "false", desc: "Disable the button" },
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

export default ButtonPage;
