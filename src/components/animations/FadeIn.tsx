import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/libs/motion";

gsap.registerPlugin(ScrollTrigger);

interface FadeInProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  y?: number;
  className?: string;
  triggerOnView?: boolean;
}

export const FadeIn = ({
  children,
  duration = 0.8,
  delay = 0,
  y = 20,
  className = "",
  triggerOnView = true,
}: FadeInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      if (triggerOnView) {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
        return;
      }

      gsap.fromTo(el, { opacity: 0, y }, { opacity: 1, y: 0, duration, delay, ease: "power2.out" });
    }, ref);

    return () => ctx.revert();
  }, [duration, delay, y, triggerOnView, reducedMotion]);

  return (
    <div ref={ref} className={className} style={{ opacity: reducedMotion ? 1 : 0 }}>
      {children}
    </div>
  );
};
