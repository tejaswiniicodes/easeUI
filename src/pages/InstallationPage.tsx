import CodeBlock from "@/components/docs/CodeBlock";

const InstallationPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Getting started</p>
    <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">Installation</h1>
    <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">Add EaseUI to an existing React project, then import its stylesheet once at the application boundary.</p>

    <div className="mt-12 space-y-9">
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[var(--foreground)]">npm</h2>
        <CodeBlock language="bash" code="npm install dev-ease-ui" />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[var(--foreground)]">pnpm</h2>
        <CodeBlock language="bash" code="pnpm add dev-ease-ui" />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[var(--foreground)]">yarn</h2>
        <CodeBlock language="bash" code="yarn add dev-ease-ui" />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Use a component</h2>
        <CodeBlock code={'import { Button } from "dev-ease-ui";\nimport "dev-ease-ui/style.css";\n\nexport function App() {\n  return <Button>Get started</Button>;\n}'} />
      </section>
    </div>
  </div>
);

export default InstallationPage;
