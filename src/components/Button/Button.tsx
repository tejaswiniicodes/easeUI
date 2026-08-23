import { forwardRef, useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";
import { prefersReducedMotion } from "@/libs/motion";

type EntranceAnimation = keyof typeof entranceAnimations;
type HoverAnimation = keyof typeof hoverAnimations;

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-foreground)]",
        secondary: "bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text)]",
        outline: "border border-[var(--border)] bg-transparent hover:bg-[var(--bg-secondary)] text-[var(--text)]",
        ghost: "hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text)]",
        destructive: "bg-[var(--destructive)] hover:opacity-90 text-white",
        success: "bg-[var(--success)] hover:opacity-90 text-white",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  animation?: EntranceAnimation;
  hoverAnimation?: HoverAnimation;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      animation = "none",
      hoverAnimation = "none",
      icon,
      iconRight,
      children,
      ...props
    },
    ref
  ) => {
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
      const element = buttonRef.current;
      if (!element || animation === "none" || prefersReducedMotion()) return;

      const tween = entranceAnimations[animation](element);
      return () => {
        tween?.kill();
      };
    }, [animation]);

    useEffect(() => {
      const element = buttonRef.current;
      if (!element || hoverAnimation !== "wobbleFollow" || prefersReducedMotion()) return;

      return hoverAnimations.wobbleFollow(element);
    }, [hoverAnimation]);

    const setButtonRef = (element: HTMLButtonElement | null) => {
      buttonRef.current = element;
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (hoverAnimation !== "none" && hoverAnimation !== "wobbleFollow" && !prefersReducedMotion()) {
        hoverAnimations[hoverAnimation](e.currentTarget);
      }
      props.onMouseEnter?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (hoverAnimation === "float3D") {
        hoverAnimations.reset(e.currentTarget);
      }
      props.onMouseLeave?.(e);
    };

    return (
      <button
        ref={setButtonRef}
        className={cn(buttonVariants({ variant, size, className }))}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
        {iconRight && <span className="shrink-0">{iconRight}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
