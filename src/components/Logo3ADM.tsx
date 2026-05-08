import { Link } from "@tanstack/react-router";

// Uses the real 3ADM logo image placed in /public/assets/logo-3adm.png
export function Logo3ADM({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = size === "sm" ? 48 : size === "lg" ? 100 : 80;
  return (
    <Link to="/" className="flex items-center shrink-0">
      <img
        src="/assets/logo-3adm.png"
        alt="3ADM — Impulsionando o Sucesso Tecnológico"
        style={{ height: h, width: "auto", objectFit: "contain" }}
        draggable={false}
      />
    </Link>
  );
}
