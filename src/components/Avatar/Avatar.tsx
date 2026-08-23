import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/libs/utils";

interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeMap = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
  xl: "w-20 h-20 text-xl",
};

const Avatar = ({ src, alt = "", fallback, size = "md", className, ...props }: AvatarProps) => {
  const [imgError, setImgError] = useState(false);
  const showFallback = !src || imgError;

  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full",
        sizeMap[size],
        className
      )}
    >
      {showFallback ? (
        <div className="flex h-full w-full items-center justify-center bg-[var(--bg-tertiary)] text-[var(--text-secondary)] font-medium rounded-full">
          {fallback || "?"}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover rounded-full"
          {...props}
        />
      )}
    </div>
  );
};

const AvatarGroup = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("flex -space-x-2", className)}>{children}</div>
);

export { Avatar, AvatarGroup };
