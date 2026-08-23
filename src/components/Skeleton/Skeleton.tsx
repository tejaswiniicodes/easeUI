import { cn } from "@/libs/utils";

interface SkeletonProps {
  className?: string;
}

const Skeleton = ({ className }: SkeletonProps) => (
  <div className={cn("animate-pulse rounded-md bg-[var(--bg-tertiary)]", className)} />
);

export { Skeleton };
