import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Clipboard,
  Code2,
  Component,
  FormInput,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react";
import { FadeIn, HoverCard, Magnetic, ScaleIn, SlideIn, Stagger } from "@/components/animations";

const pillars = [
  {
    icon: Component,
    title: "Components",
    description: "A practical set of composable React primitives for complete interface work.",
    path: "/components/button",
    action: "Explore components",
  },
  {
    icon: FormInput,
    title: "Forms",
    description: "Polished field building blocks and working form flows ready to adapt.",
    path: "/forms",
    action: "Explore forms",
  },
  {
    icon: WandSparkles,
    title: "Motion",
    description: "GSAP-powered entrance and interaction components with sensible defaults.",
    path: "/animations",
    action: "Explore motion",
  },
];

const installCommand = "npm install dev-ease-ui";

const HomePage = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  const copyInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-[var(--background)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] overflow-hidden">
        <div className="absolute left-1/2 top-[-13rem] h-[33rem] w-[33rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute right-[-8rem] top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="easeui-grid absolute inset-0 opacity-70" />
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-28">
        <div className="max-w-2xl">
          <FadeIn triggerOnView={false} duration={0.45} y={18} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/75 px-3 py-1.5 text-sm font-medium text-[var(--primary)] shadow-sm backdrop-blur">
              <Sparkles size={15} aria-hidden="true" />
              React components with motion built in
            </span>
          </FadeIn>
          <SlideIn triggerOnView={false} duration={0.68} delay={0.08} distance={26} className="mb-6">
            <h1 className="max-w-2xl text-4xl font-bold tracking-[-0.045em] text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Build calmly. Ship beautifully. <span className="text-[var(--primary)]">Move with purpose.</span>
            </h1>
          </SlideIn>
          <FadeIn triggerOnView={false} duration={0.5} delay={0.2} y={16} className="mb-8">
            <p className="max-w-xl text-lg leading-8 text-[var(--muted-foreground)] sm:text-xl">
              EaseUI pairs a focused component library with expressive GSAP motion, so polished product interfaces feel straightforward to build.
            </p>
          </FadeIn>
          <FadeIn triggerOnView={false} duration={0.45} delay={0.3} y={14} className="mb-8 flex flex-wrap gap-3">
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={() => navigate("/components")}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-lg shadow-indigo-500/20 transition-colors hover:bg-[var(--primary-hover)]"
              >
                Explore components <ArrowRight size={17} aria-hidden="true" />
              </button>
            </Magnetic>
            <button
              type="button"
              onClick={() => navigate("/docs")}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
            >
              Get started <Code2 size={17} aria-hidden="true" />
            </button>
          </FadeIn>
          <FadeIn triggerOnView={false} duration={0.4} delay={0.38} y={12}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted-foreground)]">
              {["TypeScript first", "Composable primitives", "Motion-aware"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <ScaleIn triggerOnView={false} duration={0.65} delay={0.16} scale={0.96}>
          <HoverCard lift={6} shadow="0 28px 70px rgba(79, 70, 229, 0.22)">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary-light)] text-[var(--primary)]"><Box size={17} aria-hidden="true" /></span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">Product health</p>
                    <p className="text-xs text-[var(--text-muted)]">A composed EaseUI surface</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">Live</span>
              </div>
              <div className="space-y-5 p-5 sm:p-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-4">
                    <p className="text-xs font-medium text-[var(--text-muted)]">Weekly usage</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)]">24.8k</p>
                    <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">+18.6% this week</p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-4">
                    <p className="text-xs font-medium text-[var(--text-muted)]">Release status</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)]">Ready</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-elevated)]">
                      <div className="h-full w-[82%] rounded-full bg-[var(--primary)]" />
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border)] p-4">
                  <div className="mb-3 flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--foreground)]">Ship with confidence</span>
                    <span className="text-[var(--primary)]">82%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Card', 'Progress', 'Badge'].map((badge) => <span key={badge} className="rounded-md bg-[var(--primary-light)] px-2 py-1 text-[11px] font-medium text-[var(--primary)]">{badge}</span>)}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" className="flex-1 rounded-lg bg-[var(--primary)] px-3 py-2.5 text-sm font-semibold text-[var(--primary-foreground)]">Publish update</button>
                  <button type="button" className="rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-medium text-[var(--foreground)]">Preview</button>
                </div>
              </div>
            </div>
          </HoverCard>
        </ScaleIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <FadeIn className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Built for the interface layer</p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">Three focused paths to a more expressive UI.</h2>
        </FadeIn>
        <Stagger className="grid gap-4 md:grid-cols-3" stagger={0.1} distance={20}>
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <HoverCard key={pillar.title} lift={5} shadow="0 20px 45px rgba(79, 70, 229, 0.14)">
                <button
                  type="button"
                  onClick={() => navigate(pillar.path)}
                  className="group h-full w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left transition-colors hover:border-[var(--primary)]/50"
                >
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-light)] text-[var(--primary)] transition-transform group-hover:scale-105"><Icon size={21} aria-hidden="true" /></span>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">{pillar.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--muted-foreground)]">{pillar.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)]">{pillar.action}<ArrowRight size={15} aria-hidden="true" /></span>
                </button>
              </HoverCard>
            );
          })}
        </Stagger>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] px-6 py-12 text-center sm:px-10 sm:py-16">
            <div className="pointer-events-none absolute -left-20 top-0 h-48 w-48 rounded-full bg-indigo-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-10 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <Zap size={24} className="mx-auto mb-4 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Built to be explored, not just installed.</h2>
              <p className="mt-3 text-[var(--muted-foreground)]">Start with a component, examine the motion, and adapt the pieces to your product.</p>
              <div className="mx-auto mt-7 flex max-w-md items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-background)] p-2 pl-4 text-left shadow-lg">
                <code className="min-w-0 flex-1 truncate font-mono text-sm text-[var(--code-foreground)]">{installCommand}</code>
                <button
                  type="button"
                  onClick={copyInstallCommand}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  aria-label="Copy installation command"
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Clipboard size={15} aria-hidden="true" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => navigate("/components")} className="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-hover)]">Explore Components</button>
                <button type="button" onClick={() => navigate("/animations")} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]">View Animations</button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};

export default HomePage;
