import { cn } from "./cn";

/**
 * Logo : emblème « AM » (images/logo-web.webp, version claire pour fond sombre,
 * générée à partir de images/logo.png) + séparateur + nom sur deux lignes.
 */
export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const lg = size === "lg";
  return (
    <a
      href="#top"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <img
        src="/images/logo-web.webp"
        alt=""
        width={400}
        height={181}
        decoding="async"
        className={cn(
          "w-auto shrink-0 transition-transform duration-500 group-hover:scale-105",
          lg ? "h-11" : "h-8",
        )}
      />
    </a>
  );
}
