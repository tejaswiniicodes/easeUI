import { Navbar } from "@/components/Navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/docs/PropsTable";
import CodeBlock from "@/components/docs/CodeBlock";

const NavbarPage = () => {
  const usageCode = `import { Navbar } from "dev-ease-ui";

<Navbar variant="light" size="default">
  <h1>Logo</h1>
  <nav>Links...</nav>
</Navbar>`;

  const variantsCode = `// Light variant (default)
<Navbar variant="light">...</Navbar>

// Dark variant
<Navbar variant="dark">...</Navbar>

// Primary variant
<Navbar variant="primary">...</Navbar>

// Glass variant
<Navbar variant="glass">...</Navbar>`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "primary" | "glass"',
      default: '"light"',
      description: "The visual style variant of the navbar",
    },
    {
      prop: "size",
      type: '"sm" | "default" | "lg" | "xl"',
      default: '"default"',
      description: "Controls the height of the navbar",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "GSAP entrance animation when the navbar mounts",
    },
    {
      prop: "hoverAnimation",
      type: '"jiggle" | "scale" | "bounce" | "none"',
      default: '"none"',
      description: "GSAP hover animation effect",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description: "Render as a different element using Radix Slot",
    },
  ];

  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">Navbar</h1>
        <p className="text-lg text-[var(--text-secondary)]">
          A navigation bar component with multiple variants, sizes, and GSAP-powered animations.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Installation</h2>
        <CodeBlock language="bash" code="npm install dev-ease-ui" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full">
            <Navbar variant="light" size="default">
              <h1>Logo</h1>
              <div className="flex gap-5">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
              </div>
            </Navbar>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <ComponentDemo code={variantsCode}>
          <div className="flex flex-col gap-4 w-full">
            <Navbar variant="light" size="sm">Light Navbar</Navbar>
            <Navbar variant="dark" size="sm">Dark Navbar</Navbar>
            <Navbar variant="primary" size="sm">Primary Navbar</Navbar>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable props={propsData} />
      </section>
    </div>
  );
};

export default NavbarPage;
