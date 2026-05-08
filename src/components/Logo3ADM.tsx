import { Link } from "@tanstack/react-router";

/**
 * Logo3ADM — Visual overflow technique
 *
 * The trick: `transform: scale(factor)` enlarges the logo VISUALLY
 * without changing its layout box.  The element still occupies the
 * same amount of space in the flex row, so the nav/icons are never
 * displaced.  The header must NOT have `overflow: hidden` (it doesn't).
 *
 * Size guide (layout height → visual height):
 *  sm  → 44px layout  · scale 1.0  → renders at  44px
 *  md  → 64px layout  · scale 1.5  → renders at  96px  ← header usage
 *  lg  → 80px layout  · scale 1.6  → renders at 128px
 */

const SIZES: Record<
  "sm" | "md" | "lg",
  { layoutH: number; scale: number; reservedW: number }
> = {
  sm: { layoutH: 44, scale: 1.0,  reservedW: 120 },
  md: { layoutH: 64, scale: 1.55, reservedW: 160 }, // main header
  lg: { layoutH: 80, scale: 1.6,  reservedW: 200 },
};

export function Logo3ADM({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { layoutH, scale, reservedW } = SIZES[size];

  return (
    <Link
      to="/"
      className="shrink-0"
      style={{
        /**
         * The link wrapper is an IN-FLOW flex item.
         * Its layout dimensions are fixed so it never shifts siblings.
         */
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "flex-start",
        position: "relative",
        height: layoutH,
        width: reservedW,
        overflow: "visible", // let the scaled image bleed outside
      }}
    >
      <img
        src="/assets/logo-3adm.png"
        alt="3ADM — Impulsionando o Sucesso Tecnológico"
        draggable={false}
        style={{
          /**
           * Position the image absolutely so its natural size doesn't
           * interfere with layout, then centre it within the wrapper
           * and scale it up visually.
           *
           * transform-origin: left center  → scales toward the right,
           * keeping the left edge anchored (natural for a header logo).
           */
          position: "absolute",
          top: "50%",
          left: 0,
          height: layoutH,
          width: "auto",
          objectFit: "contain",
          transform: `translateY(-50%) scale(${scale})`,
          transformOrigin: "left center",
          // Smooth appearance on load
          imageRendering: "high-quality",
        }}
      />
    </Link>
  );
}
