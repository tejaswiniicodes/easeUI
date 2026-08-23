import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/libs/motion";

gsap.registerPlugin(ScrollTrigger);

type RevealDirection = "top" | "bottom" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  duration?: number;
  delay?: number;
  className?: string;
}

const clipPaths: Record<RevealDirection, { from: string; to: string }> = {
  top: { from: "inset(100% 0 0 0)", to: "inset(0% 0 0 0)" },
  bottom: { from: "inset(0 0 100% 0)", to: "inset(0 0 0% 0)" },
  left: { from: "inset(0 100% 0 0)", to: "inset(0 0% 0 0)" },
  right: { from: "inset(0 0 0 100%)", to: "inset(0 0 0 0%)" },
};

export const Reveal = ({
  children,
  direction = "top",
  duration = 1,
  delay = 0,
  className = "",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { from, to } = clipPaths[direction];

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(el, { clipPath: "inset(0 0 0 0)" });
        return;
      }

      gsap.fromTo(
        el,
        { clipPath: from },
        {
          clipPath: to,
          duration,
          delay,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [direction, duration, delay, reducedMotion]);

  return (
    <div ref={ref} className={className} style={{ clipPath: reducedMotion ? undefined : clipPaths[direction].from }}>
      {children}
    </div>
  );
};
