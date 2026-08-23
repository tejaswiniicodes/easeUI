import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/libs/motion";

gsap.registerPlugin(ScrollTrigger);

interface StaggerProps {
  children: ReactNode;
  stagger?: number;
  duration?: number;
  delay?: number;
  from?: "y" | "x" | "opacity" | "scale";
  distance?: number;
  className?: string;
}

export const Stagger = ({
  children,
  stagger = 0.12,
  duration = 0.6,
  delay = 0,
  from = "y",
  distance = 40,
  className = "",
}: StaggerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const childElements = Array.from(el.children);
    if (!childElements.length) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (from === "y") fromVars.y = distance;
    else if (from === "x") fromVars.x = distance;
    else if (from === "scale") fromVars.scale = 0.8;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(childElements, { opacity: 1, x: 0, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(childElements, fromVars, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [stagger, duration, delay, from, distance, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
