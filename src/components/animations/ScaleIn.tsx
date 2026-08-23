import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/libs/motion";

gsap.registerPlugin(ScrollTrigger);

interface ScaleInProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  scale?: number;
  ease?: string;
  className?: string;
  triggerOnView?: boolean;
}

export const ScaleIn = ({
  children,
  duration = 0.6,
  delay = 0,
  scale = 0.8,
  ease = "back.out(1.7)",
  className = "",
  triggerOnView = true,
}: ScaleInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(el, { opacity: 1, scale: 1 });
        return;
      }

      if (triggerOnView) {
        gsap.fromTo(
          el,
          { opacity: 0, scale },
          {
            opacity: 1,
            scale: 1,
            duration,
            delay,
            ease,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
        return;
      }

      gsap.fromTo(el, { opacity: 0, scale }, { opacity: 1, scale: 1, duration, delay, ease });
    }, ref);

    return () => ctx.revert();
  }, [duration, delay, scale, ease, triggerOnView, reducedMotion]);

  return (
    <div ref={ref} className={className} style={{ opacity: reducedMotion ? 1 : 0 }}>
      {children}
    </div>
  );
};
