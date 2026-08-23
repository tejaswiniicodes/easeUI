import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/libs/utils";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "left" | "right";
  className?: string;
}

const Drawer = ({ isOpen, onClose, children, side = "right", className }: DrawerProps) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          "absolute top-0 h-full w-80 max-w-[90vw] bg-[var(--bg)] shadow-xl overflow-auto animate-slideIn",
          side === "right" ? "right-0" : "left-0",
          className
        )}
        style={{ animationDirection: side === "left" ? "normal" : "normal" }}
      >
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
          <h3 className="font-semibold text-[var(--text)]">Menu</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

const DrawerTrigger = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => (
  <div onClick={onClick} className="cursor-pointer">{children}</div>
);

const DrawerContent = ({ children }: { children: ReactNode }) => <div>{children}</div>;

const DrawerHeader = ({ children }: { children: ReactNode }) => (
  <div className="mb-4">{children}</div>
);

const DrawerTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="text-lg font-semibold text-[var(--text)]">{children}</h3>
);

const DrawerDescription = ({ children }: { children: ReactNode }) => (
  <p className="text-sm text-[var(--text-secondary)] mt-1">{children}</p>
);

const DrawerFooter = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("mt-6 pt-4 border-t border-[var(--border)] flex gap-3", className)}>{children}</div>
);

export { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter };
