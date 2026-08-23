import { ArrowRight, Box, FormInput, Sparkles, WandSparkles } from "lucide-react";
import { useNavigate } from "react-router";
import CodeBlock from "@/components/docs/CodeBlock";

const DocsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Getting started</p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">A practical React UI toolkit with motion in the right places.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">EaseUI brings together composable interface components, form examples, and GSAP-powered interaction primitives. Start with a component and keep the visual language consistent as your product grows.</p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">Install EaseUI</h2>
        <p className="mt-2 text-[var(--muted-foreground)]">Use your preferred package manager, then import both a component and the bundled styles.</p>
        <div className="mt-5 space-y-4">
          <CodeBlock language="bash" code="npm install dev-ease-ui" />
          <CodeBlock code={'import { Button } from "dev-ease-ui";\nimport "dev-ease-ui/style.css";\n\nexport function SaveButton() {\n  return <Button>Save changes</Button>;\n}'} />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">Choose a starting point</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { title: "Components", description: "Build durable interface foundations.", icon: Box, path: "/components" },
            { title: "Forms", description: "Adapt full form examples to your flow.", icon: FormInput, path: "/forms" },
            { title: "Motion", description: "Add considered GSAP interaction.", icon: WandSparkles, path: "/animations" },
          ].map(({ title, description, icon: Icon, path }) => (
            <button key={title} type="button" onClick={() => navigate(path)} className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-colors hover:border-[var(--primary)]/50 hover:bg-[var(--muted)]">
              <Icon size={21} className="text-[var(--primary)]" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-[var(--foreground)]">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">Explore <ArrowRight size={15} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </section>

      <aside className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--primary-light)] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <div className="flex items-center gap-2 font-semibold text-[var(--foreground)]"><Sparkles size={17} className="text-[var(--primary)]" aria-hidden="true" /> Motion built in</div>
          <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">Use the animation wrappers for entrances and interactions that already respect reduced-motion preferences.</p>
        </div>
        <button type="button" onClick={() => navigate("/animations")} className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] sm:mt-0">Browse motion <ArrowRight size={15} aria-hidden="true" /></button>
      </aside>
    </div>
  );
};

export default DocsPage;
