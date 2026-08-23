import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/libs/utils";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const Select = ({ options, value, onChange, placeholder = "Select...", disabled = false, className }: SelectProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={cn("relative w-full", className)}>
      <button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        className={cn(
          "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-colors",
          "border-[var(--border)] bg-[var(--bg)] text-left",
          "hover:border-[var(--border-hover)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--primary)]",
          disabled && "opacity-50 cursor-not-allowed",
          open && "border-[var(--primary)] ring-2 ring-[var(--ring)]"
        )}
      >
        <span className={cn(!selected && "text-[var(--text-muted)]")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown size={16} className={cn("text-[var(--text-muted)] transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] shadow-lg overflow-hidden animate-fadeIn">
          <div className="max-h-60 overflow-auto p-1">
            {options.length === 0 ? (
              <div className="py-4 text-center text-sm text-[var(--text-muted)]">No options available</div>
            ) : (
              options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    if (!option.disabled) {
                      onChange?.(option.value);
                      setOpen(false);
                    }
                  }}
                  disabled={option.disabled}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors text-left",
                    "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)]",
                    option.value === value && "bg-[var(--bg-secondary)] text-[var(--text)]",
                    option.disabled && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <span className="flex-1">{option.label}</span>
                  {option.value === value && <Check size={14} className="text-[var(--primary)]" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export { Select };
