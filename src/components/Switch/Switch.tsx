import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/libs/utils";

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, checked, id, ...props }, ref) => {
    const switchId = id || props.name;

    return (
      <label className={cn("flex items-center gap-3 cursor-pointer", className)}>
        <div className="relative inline-flex h-6 w-11 items-center">
          <input
            type="checkbox"
            ref={ref}
            id={switchId}
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <div
            className={cn(
              "h-6 w-11 rounded-full transition-colors",
              "bg-[var(--bg-tertiary)] border border-[var(--border)]",
              "peer-checked:bg-[var(--primary)] peer-checked:border-[var(--primary)]",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--ring)] peer-focus-visible:ring-offset-2"
            )}
          />
          <div
            className={cn(
              "absolute left-0.5 top-0.5 h-5 w-5 rounded-full transition-transform",
              "bg-[var(--bg)] shadow-sm",
              "peer-checked:translate-x-5"
            )}
          />
        </div>
        {label && <span className="text-sm text-[var(--text)]">{label}</span>}
      </label>
    );
  }
);

Switch.displayName = "Switch";

export { Switch };
