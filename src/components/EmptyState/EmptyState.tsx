import { type ReactNode } from "react";
import { cn } from "@/libs/utils";

interface EmptyStateProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({ icon, title, description, action, className }: EmptyStateProps) => (
  <div className={cn("flex flex-col items-center justify-center py-12 text-center", className)}>
    {icon && <div className="mb-4 text-[var(--text-muted)]">{icon}</div>}
    {title && <h3 className="text-lg font-semibold text-[var(--text)] mb-1">{title}</h3>}
    {description && <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-4">{description}</p>}
    {action}
  </div>
);

export { EmptyState };
