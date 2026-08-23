import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/libs/utils";

interface RadioGroupContextType {
  value: string;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextType>({
  value: "",
  onChange: () => {},
});

interface RadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
}

const RadioGroup = ({ value, onChange, children, className }: RadioGroupProps) => (
  <RadioGroupContext.Provider value={{ value, onChange }}>
    <div className={cn("flex flex-col gap-2", className)} role="radiogroup">
      {children}
    </div>
  </RadioGroupContext.Provider>
);

interface RadioItemProps {
  value: string;
  label?: string;
  disabled?: boolean;
  className?: string;
}

const RadioItem = ({ value, label, disabled = false, className }: RadioItemProps) => {
  const { value: selectedValue, onChange } = useContext(RadioGroupContext);
  const isSelected = selectedValue === value;

  return (
    <label
      className={cn(
        "flex items-center gap-3 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <div className="relative">
        <input
          type="radio"
          checked={isSelected}
          onChange={() => onChange(value)}
          disabled={disabled}
          className="sr-only peer"
        />
        <div
          className={cn(
            "h-5 w-5 rounded-full border transition-colors",
            "border-[var(--border)] bg-[var(--bg)]",
            "peer-checked:border-[var(--primary)]",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--ring)] peer-focus-visible:ring-offset-2"
          )}
        >
          {isSelected && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
            </div>
          )}
        </div>
      </div>
      {label && <span className="text-sm text-[var(--text)]">{label}</span>}
    </label>
  );
};

const RadioGroupItem = RadioItem;

export { RadioGroup, RadioItem, RadioGroupItem };
