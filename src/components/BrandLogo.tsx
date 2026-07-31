import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** Transparent logo for nav/footer; full branded logo for hero/marketing */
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
  const src = variant === "full" ? "/logo.jpeg" : "/logo_bg.png";
  const invertInDark = variant === "mark";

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
          invertInDark && "logo-mark-invert",
          imgClassName
        )}
      />
    </div>
  );
}
