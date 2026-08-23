import { forwardRef, type InputHTMLAttributes } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/libs/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  indeterminate?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked, indeterminate, id, ...props }, ref) => {
    const checkboxId = id || props.name;

    return (
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="checkbox"
            ref={ref}
            id={checkboxId}
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <label
            htmlFor={checkboxId}
            className={cn(
              "flex h-5 w-5 items-center justify-center rounded-md border transition-colors cursor-pointer",
              "border-[var(--border)] bg-[var(--bg)]",
              "peer-checked:bg-[var(--primary)] peer-checked:border-[var(--primary)] peer-checked:text-white",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--ring)] peer-focus-visible:ring-offset-2",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
            )}
          >
            {indeterminate ? (
              <Minus size={14} />
            ) : checked ? (
              <Check size={14} />
            ) : null}
          </label>
        </div>
        {label && (
          <label htmlFor={checkboxId} className="text-sm text-[var(--text)] cursor-pointer">
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
