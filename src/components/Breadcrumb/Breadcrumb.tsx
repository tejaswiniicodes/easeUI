import { type ReactNode } from "react";
import { cn } from "@/libs/utils";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  children: ReactNode;
  className?: string;
}

function Breadcrumb({ children, className }: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center text-sm", className)} aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5">{children}</ol>
    </nav>
  );
}

interface BreadcrumbItemProps {
  children: ReactNode;
  href?: string;
  isCurrent?: boolean;
  onClick?: () => void;
  className?: string;
}

function BreadcrumbItem({ children, href, isCurrent, onClick, className }: BreadcrumbItemProps) {
  return (
    <li className={cn("flex items-center gap-1.5", className)}>
      {href || onClick ? (
        <a
          href={href}
          onClick={onClick}
          className="text-gray-500 hover:text-gray-900 transition-colors"
          aria-current={isCurrent ? "page" : undefined}
        >
          {children}
        </a>
      ) : (
        <span className={cn("text-gray-900 font-medium", isCurrent && "text-gray-900")}>
          {children}
        </span>
      )}
    </li>
  );
}

interface BreadcrumbSeparatorProps {
  className?: string;
}

function BreadcrumbSeparator({ className }: BreadcrumbSeparatorProps) {
  return (
    <li className={cn("text-gray-400", className)}>
      <ChevronRight className="h-3.5 w-3.5" />
    </li>
  );
}

export { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator };
