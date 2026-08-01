import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** Color logo for nav/footer; full branded logo for hero/marketing */
  variant?: "mark" | "full";
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "mark",
  className,
  imgClassName,
  priority = false,
}: BrandLogoProps) {
  const src = variant === "full" ? "/logo.jpeg" : "/color_logo.png";

  return (
    <div className={cn("inline-flex items-center", className)}>
      <img
        src={src}
        alt="Fixend"
        width={variant === "full" ? 420 : 160}
        height={variant === "full" ? 160 : 48}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        className={cn(
          "h-auto w-auto object-contain select-none",
          "logo-mark",
          imgClassName
        )}
      />
    </div>
  );
}
