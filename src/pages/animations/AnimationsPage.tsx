import type { ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MousePointer2, Sparkles } from "lucide-react";
import { FadeIn, HoverCard, Magnetic, Reveal, ScaleIn, SlideIn, Stagger, Tilt } from "@/components/animations";
import CodeBlock from "@/components/docs/CodeBlock";
import PropsTable from "@/components/docs/PropsTable";

type Prop = { prop: string; type: string; default?: string; description: string };

interface AnimationDemoProps {
  id: string;
  title: string;
  description: string;
  code: string;
  props: Prop[];
  children: ReactNode;
}

const AnimationDemo = ({ id, title, description, code, props, children }: AnimationDemoProps) => (
  <section id={id} className="scroll-mt-24 border-b border-[var(--border-subtle)] pb-14 last:border-0">
    <div className="mb-5">
      <p className="text-sm font-semibold text-[var(--primary)]">Motion primitive</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{title}</h2>
      <p className="mt-2 max-w-2xl leading-7 text-[var(--muted-foreground)]">{description}</p>
    </div>
    <div className="mb-5 flex min-h-56 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-8">
      {children}
    </div>
    <div className="space-y-5">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">Usage</h3>
        <CodeBlock code={code} />
      </div>
      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">API</h3>
        <PropsTable props={props} />
      </div>
    </div>
  </section>
);

const AnimationsPage = () => (
  <div className="space-y-14 pb-8">
    <header>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Motion</p>
      <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">Motion that respects the interface.</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">EaseUI’s GSAP wrappers provide small, composable movements for entrances and interactions. They clean up after themselves and respect reduced-motion preferences.</p>
    </header>

    <div>
      <h2 className="mb-6 text-xl font-semibold text-[var(--foreground)]">Entrance</h2>
      <div className="space-y-14">
        <AnimationDemo
          id="fadein"
          title="FadeIn"
          description="Fades content into view with a restrained vertical offset. By default it plays once when the item enters the viewport."
          code={'import { FadeIn } from "dev-ease-ui";\n\n<FadeIn duration={0.7} y={20}>\n  <Card>Visible with a soft entrance</Card>\n</FadeIn>'}
          props={[{ prop: "duration", type: "number", default: "0.8", description: "Animation duration in seconds." }, { prop: "delay", type: "number", default: "0", description: "Delay before the animation begins." }, { prop: "y", type: "number", default: "20", description: "Starting vertical offset." }, { prop: "triggerOnView", type: "boolean", default: "true", description: "Play when the element enters the viewport." }]}
        >
          <FadeIn><div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-sm"><Sparkles className="mx-auto mb-3 text-[var(--primary)]" size={22} /><p className="font-semibold text-[var(--foreground)]">Soft, considered entrance</p><p className="mt-1 text-sm text-[var(--muted-foreground)]">Opacity and vertical motion</p></div></FadeIn>
        </AnimationDemo>
        <AnimationDemo
          id="slidein"
          title="SlideIn"
          description="Brings content in from any edge. Use it to establish direction without turning the interface into a transition demo."
          code={'import { SlideIn } from "dev-ease-ui";\n\n<SlideIn direction="left" distance={40}>\n  <Card>Arrives from the left</Card>\n</SlideIn>'}
          props={[{ prop: "direction", type: '"up" | "down" | "left" | "right"', default: '"up"', description: "Starting edge for the animation." }, { prop: "distance", type: "number", default: "60", description: "Starting offset in pixels." }, { prop: "duration", type: "number", default: "0.8", description: "Animation duration in seconds." }, { prop: "triggerOnView", type: "boolean", default: "true", description: "Play when the element enters the viewport." }]}
        >
          <div className="grid w-full max-w-md grid-cols-2 gap-3 text-sm font-medium text-[var(--foreground)]">
            <SlideIn direction="up" distance={28}><div className="flex h-20 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]"><ArrowUp size={20} /></div></SlideIn>
            <SlideIn direction="right" distance={28}><div className="flex h-20 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]"><ArrowRight size={20} /></div></SlideIn>
            <SlideIn direction="left" distance={28}><div className="flex h-20 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]"><ArrowLeft size={20} /></div></SlideIn>
            <SlideIn direction="down" distance={28}><div className="flex h-20 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]"><ArrowDown size={20} /></div></SlideIn>
          </div>
        </AnimationDemo>
        <AnimationDemo
          id="scalein"
          title="ScaleIn"
          description="Adds a small scale transition for compact surfaces such as popovers, metrics, and focused calls to action."
          code={'import { ScaleIn } from "dev-ease-ui";\n\n<ScaleIn scale={0.92}>\n  <Card>Scale into view</Card>\n</ScaleIn>'}
          props={[{ prop: "scale", type: "number", default: "0.8", description: "Starting scale value." }, { prop: "ease", type: "string", default: '"back.out(1.7)"', description: "GSAP easing value." }, { prop: "duration", type: "number", default: "0.6", description: "Animation duration in seconds." }, { prop: "triggerOnView", type: "boolean", default: "true", description: "Play when the element enters the viewport." }]}
        >
          <ScaleIn scale={0.9}><div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 text-center shadow-[var(--shadow)]"><span className="inline-flex rounded-full bg-[var(--primary-light)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">New release</span><p className="mt-4 font-semibold text-[var(--foreground)]">Scale into focus</p></div></ScaleIn>
        </AnimationDemo>
        <AnimationDemo
          id="reveal"
          title="Reveal"
          description="Uses a clipped reveal for content that benefits from a stronger, editorial transition."
          code={'import { Reveal } from "dev-ease-ui";\n\n<Reveal direction="left" duration={0.8}>\n  <Card>Reveal from the left</Card>\n</Reveal>'}
          props={[{ prop: "direction", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Edge used by the clipping mask." }, { prop: "duration", type: "number", default: "1", description: "Animation duration in seconds." }, { prop: "delay", type: "number", default: "0", description: "Delay before the animation begins." }]}
        >
          <Reveal direction="left"><div className="w-64 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] p-7 text-center text-[var(--accent-foreground)] shadow-lg"><p className="text-sm font-semibold">A focused reveal</p><p className="mt-2 text-xs text-white/75">Clipped, not distracting</p></div></Reveal>
        </AnimationDemo>
      </div>
    </div>

    <div>
      <h2 className="mb-6 text-xl font-semibold text-[var(--foreground)]">Composition</h2>
      <AnimationDemo
        id="stagger"
        title="Stagger"
        description="Coordinates a group of direct children with a consistent entrance. It is useful for short lists and card collections."
        code={'import { Stagger } from "dev-ease-ui";\n\n<Stagger stagger={0.1} from="y" distance={24}>\n  <Card>First</Card>\n  <Card>Second</Card>\n  <Card>Third</Card>\n</Stagger>'}
        props={[{ prop: "stagger", type: "number", default: "0.12", description: "Delay between children in seconds." }, { prop: "from", type: '"y" | "x" | "opacity" | "scale"', default: '"y"', description: "Starting animation property." }, { prop: "distance", type: "number", default: "40", description: "Starting distance for x or y motion." }, { prop: "duration", type: "number", default: "0.6", description: "Duration per child in seconds." }]}
      >
        <Stagger className="grid w-full max-w-md grid-cols-3 gap-3" stagger={0.12} distance={18}>
          {["Plan", "Build", "Ship"].map((item, index) => <div key={item} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center"><span className="text-xs font-medium text-[var(--text-muted)]">0{index + 1}</span><p className="mt-1 text-sm font-semibold text-[var(--foreground)]">{item}</p></div>)}
        </Stagger>
      </AnimationDemo>
    </div>

    <div>
      <h2 className="mb-6 text-xl font-semibold text-[var(--foreground)]">Interaction</h2>
      <div className="space-y-14">
        <AnimationDemo
          id="magnetic"
          title="Magnetic"
          description="Subtly follows the cursor within its bounds. Keep it for primary, high-intent controls rather than every button."
          code={'import { Magnetic } from "dev-ease-ui";\n\n<Magnetic strength={0.22}>\n  <Button>Hover me</Button>\n</Magnetic>'}
          props={[{ prop: "strength", type: "number", default: "0.35", description: "How closely the element follows the cursor." }, { prop: "className", type: "string", default: '""', description: "Classes applied to the wrapper." }]}
        >
          <Magnetic strength={0.22}><button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-lg shadow-indigo-500/20"><MousePointer2 size={17} /> Move near me</button></Magnetic>
        </AnimationDemo>
        <AnimationDemo
          id="tilt"
          title="Tilt"
          description="Applies a lightweight perspective effect that follows the pointer. It works best on a single, deliberate feature surface."
          code={'import { Tilt } from "dev-ease-ui";\n\n<Tilt maxTilt={10} scale={1.02}>\n  <Card>Move your cursor here</Card>\n</Tilt>'}
          props={[{ prop: "maxTilt", type: "number", default: "12", description: "Maximum rotation in degrees." }, { prop: "scale", type: "number", default: "1.03", description: "Scale while the item is active." }, { prop: "perspective", type: "number", default: "800", description: "CSS perspective depth in pixels." }]}
        >
          <Tilt maxTilt={10} scale={1.02}><div className="w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-[var(--shadow)]"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-light)] text-[var(--primary)]"><Sparkles size={22} /></div><p className="mt-4 font-semibold text-[var(--foreground)]">Hover to tilt</p><p className="mt-1 text-sm text-[var(--muted-foreground)]">A restrained 3D surface</p></div></Tilt>
        </AnimationDemo>
        <AnimationDemo
          id="hovercard"
          title="HoverCard"
          description="Lifts a card and adds depth on hover, giving a clear affordance to a clickable container."
          code={'import { HoverCard } from "dev-ease-ui";\n\n<HoverCard lift={8}>\n  <Card>Hover to lift</Card>\n</HoverCard>'}
          props={[{ prop: "lift", type: "number", default: "8", description: "Vertical lift in pixels." }, { prop: "shadow", type: "string", default: '"0 20px 40px rgba(...)"', description: "Shadow applied while hovering." }, { prop: "className", type: "string", default: '""', description: "Classes applied to the wrapper." }]}
        >
          <HoverCard lift={8}><div className="w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"><p className="font-semibold text-[var(--foreground)]">Hover to lift</p><p className="mt-1 text-sm text-[var(--muted-foreground)]">A simple interaction signal</p></div></HoverCard>
        </AnimationDemo>
      </div>
    </div>
  </div>
);

export default AnimationsPage;
