import { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/libs/motion";

interface HoverCardProps {
  children: ReactNode;
  lift?: number;
  shadow?: string;
  className?: string;
}

export const HoverCard = ({
  children,
  lift = 8,
  shadow = "0 20px 40px rgba(0,0,0,0.15)",
  className = "",
}: HoverCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const handleEnter = () => {
      gsap.to(el, {
        y: -lift,
        boxShadow: shadow,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        y: 0,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform,boxShadow" });
    };
  }, [lift, shadow, reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      style={reducedMotion ? undefined : { boxShadow: "0 1px 3px rgba(0,0,0,0.08)", transition: "none" }}
    >
      {children}
    </div>
  );
};
