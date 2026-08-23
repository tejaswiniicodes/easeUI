import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/libs/motion";

gsap.registerPlugin(ScrollTrigger);

interface SlideInProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  delay?: number;
  distance?: number;
  className?: string;
  triggerOnView?: boolean;
}

const directionMap = {
  up: (d: number) => ({ y: d, x: 0 }),
  down: (d: number) => ({ y: -d, x: 0 }),
  left: (d: number) => ({ x: d, y: 0 }),
  right: (d: number) => ({ x: -d, y: 0 }),
};

export const SlideIn = ({
  children,
  direction = "up",
  duration = 0.8,
  delay = 0,
  distance = 60,
  className = "",
  triggerOnView = true,
}: SlideInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const from = directionMap[direction](distance);
    const to = { x: 0, y: 0 };

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(el, { opacity: 1, x: 0, y: 0 });
        return;
      }

      if (triggerOnView) {
        gsap.fromTo(el, { opacity: 0, ...from }, {
          opacity: 1,
          ...to,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
        return;
      }

      gsap.fromTo(el, { opacity: 0, ...from }, { opacity: 1, ...to, duration, delay, ease: "power3.out" });
    }, ref);

    return () => ctx.revert();
  }, [direction, duration, delay, distance, triggerOnView, reducedMotion]);

  return (
    <div ref={ref} className={className} style={{ opacity: reducedMotion ? 1 : 0 }}>
      {children}
    </div>
  );
};
