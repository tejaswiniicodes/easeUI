import { useState, createContext, useContext, useCallback, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/libs/utils";

interface ToastData {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "success" | "warning" | "destructive";
}

interface ToastContextType {
  toast: (t: Omit<ToastData, "id">) => void;
}

const ToastContext = createContext<ToastContextType>({ toast: () => {} });

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const toast = useCallback((t: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "rounded-lg border p-4 shadow-lg animate-slideUp",
              t.variant === "success" && "bg-[var(--success-light)] border-[var(--success)]/30 text-[var(--success)]",
              t.variant === "warning" && "bg-[var(--warning-light)] border-[var(--warning)]/30 text-[var(--warning)]",
              t.variant === "destructive" && "bg-[var(--destructive-light)] border-[var(--destructive)]/30 text-[var(--destructive)]",
              !t.variant && "bg-[var(--bg)] border-[var(--border)] text-[var(--text)]"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                {t.title && <p className="font-medium text-sm">{t.title}</p>}
                {t.description && <p className="text-sm opacity-80 mt-0.5">{t.description}</p>}
              </div>
              <button onClick={() => dismiss(t.id)} className="shrink-0 opacity-60 hover:opacity-100">
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
