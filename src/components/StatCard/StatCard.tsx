import { type ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/libs/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  change?: number;
  changeLabel?: string;
  className?: string;
}

const StatCard = ({ title, value, icon, change, changeLabel, className }: StatCardProps) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <div className={cn("rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-sm", className)}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-[var(--text-secondary)]">{title}</p>
        {icon && (
          <div className="w-10 h-10 rounded-lg bg-[var(--primary-light)] text-[var(--primary)] flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>

      <div className="text-2xl font-bold text-[var(--text)]">{value}</div>

      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-2 mt-2">
          {change !== undefined && (
            <span className={cn(
              "flex items-center gap-1 text-sm font-medium",
              isPositive && "text-[var(--success)]",
              isNegative && "text-[var(--destructive)]",
              !isPositive && !isNegative && "text-[var(--text-muted)]"
            )}>
              {isPositive ? <TrendingUp size={14} /> : isNegative ? <TrendingDown size={14} /> : null}
              {Math.abs(change)}%
            </span>
          )}
          {changeLabel && (
            <span className="text-sm text-[var(--text-muted)]">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
};

export { StatCard };
