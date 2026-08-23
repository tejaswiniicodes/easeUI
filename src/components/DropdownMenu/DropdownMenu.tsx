import { useState, useRef, useEffect, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/libs/utils";

interface DropdownMenuProps {
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "right";
}

const DropdownMenu = ({ trigger, children, className, align = "left" }: DropdownMenuProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        {trigger}
      </div>

      {open && (
        <div
          className={cn(
            "absolute z-50 min-w-[12rem] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-1.5 shadow-lg mt-2 animate-fadeIn",
            align === "right" ? "right-0" : "left-0",
            className
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

const DropdownMenuItem = ({
  children,
  onClick,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm outline-none transition-colors",
      "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)]",
      className
    )}
  >
    {children}
  </button>
);

const DropdownMenuSeparator = ({ className }: { className?: string }) => (
  <div className={cn("my-1.5 h-px bg-[var(--border)]", className)} />
);

const DropdownMenuLabel = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider", className)}>
    {children}
  </div>
);

const DropdownMenuTrigger = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-center gap-2", className)}>
    {children}
    <ChevronDown size={14} className="text-[var(--text-muted)]" />
  </div>
);

export { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuTrigger };
