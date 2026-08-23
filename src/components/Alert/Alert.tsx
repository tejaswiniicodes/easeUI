import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4",
  {
    variants: {
      variant: {
        default: "bg-[var(--bg-secondary)] border-[var(--border)] text-[var(--text)]",
        success: "bg-[var(--success-light)] border-[var(--success)]/30 text-[var(--success)]",
        warning: "bg-[var(--warning-light)] border-[var(--warning)]/30 text-[var(--warning)]",
        destructive: "bg-[var(--destructive-light)] border-[var(--destructive)]/30 text-[var(--destructive)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface AlertProps extends VariantProps<typeof alertVariants> {
  children: ReactNode;
  title?: string;
  className?: string;
}

const Alert = ({ variant, children, title, className }: AlertProps) => (
  <div role="alert" className={cn(alertVariants({ variant }), className)}>
    {title && <h5 className="mb-1 font-medium leading-none tracking-tight">{title}</h5>}
    <div className="text-sm opacity-90">{children}</div>
  </div>
);

export { Alert, alertVariants };
