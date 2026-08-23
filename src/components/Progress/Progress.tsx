import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const progressVariants = cva(
  "relative h-4 w-full overflow-hidden rounded-full bg-[var(--bg-tertiary)]",
  {
    variants: {
      variant: {
        default: "bg-[var(--primary)]",
        success: "bg-[var(--success)]",
        warning: "bg-[var(--warning)]",
        destructive: "bg-[var(--destructive)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface ProgressProps extends VariantProps<typeof progressVariants> {
  value?: number;
  showLabel?: boolean;
  className?: string;
}

const Progress = ({ value = 0, variant, showLabel = false, className }: ProgressProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between mb-1.5">
          <span className="text-sm text-[var(--text-secondary)]">Progress</span>
          <span className="text-sm font-medium text-[var(--text)]">{clampedValue}%</span>
        </div>
      )}
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
        <div
          className={cn("h-full rounded-full transition-all duration-500", progressVariants({ variant }))}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
};

export { Progress };
