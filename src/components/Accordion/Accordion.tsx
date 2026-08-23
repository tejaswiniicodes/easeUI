import { useState, createContext, useContext, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/libs/utils";

interface AccordionContextType {
  openItems: Set<string>;
  toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType>({
  openItems: new Set(),
  toggleItem: () => {},
});

interface AccordionProps {
  children: ReactNode;
  className?: string;
  type?: "single" | "multiple";
}

const Accordion = ({ children, className, type = "single" }: AccordionProps) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (type === "single") {
        if (next.has(id)) next.clear();
        else { next.clear(); next.add(id); }
      } else {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      }
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={cn("divide-y divide-[var(--border)]", className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

interface AccordionItemProps {
  value: string;
  children: ReactNode;
  className?: string;
}

const AccordionItem = ({ children, className }: AccordionItemProps) => (
  <div className={cn("py-0", className)}>{children}</div>
);

interface AccordionTriggerProps {
  children: ReactNode;
  value: string;
  className?: string;
}

const AccordionTrigger = ({ children, value, className }: AccordionTriggerProps) => {
  const { openItems, toggleItem } = useContext(AccordionContext);
  const isOpen = openItems.has(value);

  return (
    <button
      onClick={() => toggleItem(value)}
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "flex w-full items-center justify-between py-4 px-2 font-medium text-[var(--text)] transition-all hover:text-[var(--primary)]",
        "[&[data-state=open]>svg]:rotate-180",
        className
      )}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200" />
    </button>
  );
};

interface AccordionContentProps {
  children: ReactNode;
  value: string;
  className?: string;
}

const AccordionContent = ({ children, value, className }: AccordionContentProps) => {
  const { openItems } = useContext(AccordionContext);
  if (!openItems.has(value)) return null;

  return (
    <div className={cn("overflow-hidden text-sm px-2 pb-4 animate-fadeIn", className)}>
      {children}
    </div>
  );
};

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
