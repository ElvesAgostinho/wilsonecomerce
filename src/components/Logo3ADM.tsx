import { Link } from "@tanstack/react-router";

const P = "#6B21A8";
const NAVY = "#1A1F6E";

export function Logo3ADM({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const s = size === "sm" ? 32 : size === "lg" ? 52 : 40;
  const uid = "adm-bag"; // stable ID — only one logo instance
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0">
      <div style={{ width: s, height: s, flexShrink: 0 }}>
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id={uid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B35C9" />
              <stop offset="100%" stopColor="#4A1080" />
            </linearGradient>
          </defs>
          {/* Bag body */}
          <rect x="12" y="42" width="82" height="66" rx="13" fill={`url(#${uid})`} />
          {/* Bag handle */}
          <path d="M36 42 Q36 18 60 18 Q84 18 84 42"
            stroke={`url(#${uid})`} strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* Hex pattern — inner dots */}
          <circle cx="44" cy="66" r="5" fill="rgba(255,255,255,0.30)" />
          <circle cx="62" cy="58" r="5" fill="rgba(255,255,255,0.22)" />
          <circle cx="62" cy="76" r="5" fill="rgba(255,255,255,0.22)" />
          <circle cx="80" cy="66" r="5" fill="rgba(255,255,255,0.30)" />
          <circle cx="44" cy="84" r="4" fill="rgba(255,255,255,0.18)" />
          <circle cx="80" cy="84" r="4" fill="rgba(255,255,255,0.18)" />
          {/* Cursor / pointer arrow */}
          <path d="M16 88 L16 108 L25 102 L31 114 L37 111 L31 99 L43 99 Z"
            fill="white" opacity="0.92" />
        </svg>
      </div>
      <div className="leading-none">
        <div className="flex items-baseline gap-0" style={{ lineHeight: 1 }}>
          <span className="font-black text-2xl" style={{ color: NAVY }}>3</span>
          <span className="font-black text-2xl" style={{ color: P }}>ADM</span>
        </div>
        <div className="text-[8px] font-bold tracking-widest uppercase mt-0.5" style={{ color: "#9D8FBB" }}>
          Impulsionando o Sucesso Tecnológico
        </div>
        <div className="text-[7px] font-semibold tracking-wide" style={{ color: "#C0B0D8" }}>
          Comércio e Prestação de Serviços
        </div>
      </div>
    </Link>
  );
}
