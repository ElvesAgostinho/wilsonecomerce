import { Link } from "@tanstack/react-router";

const SIZES: Record<"sm" | "md" | "lg", { layoutH: number; scale: number; reservedW: number }> = {
  sm: { layoutH: 44, scale: 1.0,  reservedW: 120 },
  md: { layoutH: 64, scale: 1.55, reservedW: 160 },
  lg: { layoutH: 80, scale: 1.6,  reservedW: 200 },
};

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * 3ADM Official Logo Component
 *
 * Uses a visual scaling trick: the image is scaled up visually via CSS `transform: scale()`
 * while the layout box stays fixed, keeping the header layout stable.
 *
 * Usage: <Logo3ADM size="md" />
 */
export function Logo3ADM({ size = "md", className = "" }: LogoProps) {
  const { layoutH, scale, reservedW } = SIZES[size];

  return (
    <Link
      to="/"
      className={`shrink-0 ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "flex-start",
        position: "relative",
        height: layoutH,
        width: reservedW,
        overflow: "visible",
      }}
    >
      <img
        src="/assets/logo-3adm.png"
        alt="3ADM — Impulsionando o Sucesso Tecnológico"
        draggable={false}
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          height: layoutH,
          width: "auto",
          objectFit: "contain",
          transform: `translateY(-50%) scale(${scale})`,
          transformOrigin: "left center",
          imageRendering: "auto",
        }}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "https://placehold.co/400x120/1A1F6E/FFFFFF?text=3ADM";
        }}
      />
    </Link>
  );
}
