import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart, Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const CARD_W = 256;
const GAP = 16;
const AUTO_MS = 3500; // milliseconds between auto-advance

interface Product {
  id: string;
  name: string;
  price: number;
  old_price?: number | null;
  main_image?: string | null;
  brand?: { name: string } | null;
}

interface Props {
  products: Product[];
  isLoading?: boolean;
}

export function ProductCarousel({ products, isLoading }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // useRef for paused — avoids stale closure inside setInterval
  const pausedRef = useRef(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const { addItem } = useCart();

  /* ── arrow state ── */
  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  /* ── scroll by N cards ── */
  const advance = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const step = CARD_W + GAP;
    const max = el.scrollWidth - el.clientWidth;
    const next = el.scrollLeft >= max - 4 ? 0 : el.scrollLeft + step;
    el.scrollTo({ left: next, behavior: "smooth" });
    setTimeout(updateArrows, 400);
  }, [updateArrows]);

  const goLeft = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const step = CARD_W + GAP;
    const prev = el.scrollLeft <= 4 ? el.scrollWidth - el.clientWidth : el.scrollLeft - step;
    el.scrollTo({ left: prev, behavior: "smooth" });
    setTimeout(updateArrows, 400);
  }, [updateArrows]);

  /* ── auto-play: pure interval, reads pausedRef (no stale closure) ── */
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!pausedRef.current) advance();
    }, AUTO_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [advance]); // advance is stable (useCallback with no deps that change)

  /* ── hover handlers ── */
  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  const SKELETONS = [1, 2, 3, 4, 5];

  return (
    <div
      className="relative"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* ── LEFT arrow ── */}
      <button
        onClick={goLeft}
        aria-label="Anterior"
        className="absolute left-0 top-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full shadow-elevated transition-all -translate-y-1/2 -translate-x-4 hover:scale-110"
        style={{ background: canLeft ? P : "#EDE9F8", color: canLeft ? "white" : "#C0B0D8" }}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* ── RIGHT arrow ── */}
      <button
        onClick={advance}
        aria-label="Próximo"
        className="absolute right-0 top-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full shadow-elevated transition-all -translate-y-1/2 translate-x-4 hover:scale-110"
        style={{ background: canRight ? P : "#EDE9F8", color: canRight ? "white" : "#C0B0D8" }}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* ── Track ── */}
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="flex overflow-x-auto scrollbar-hide px-2 py-4"
        style={{ gap: GAP, scrollSnapType: "x mandatory" }}
      >
        {isLoading
          ? SKELETONS.map(i => (
            <div key={i}
              className="shrink-0 rounded-2xl animate-pulse"
              style={{
                width: CARD_W, height: 320, flexShrink: 0, scrollSnapAlign: "start",
                background: "linear-gradient(180deg,#F5F0FF,#EDE9F8)",
              }}
            />
          ))
          : products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => addItem({
                id: p.id, name: p.name, price: p.price,
                image: p.main_image ?? "", qty: 1,
              })}
            />
          ))
        }
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Individual product card
───────────────────────────────────────────────────────────────── */
function ProductCard({ product: p, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <div
      className="group shrink-0 bg-white rounded-2xl border flex flex-col overflow-hidden
                 transition-all duration-300 hover:shadow-elevated hover:-translate-y-1"
      style={{
        width: CARD_W, flexShrink: 0, scrollSnapAlign: "start",
        borderColor: "#EDE9F8",
      }}
    >
      {/* Image */}
      <Link
        to="/produto/$id"
        params={{ id: p.id }}
        className="relative flex items-center justify-center overflow-hidden bg-gray-50"
        style={{ height: 196 }}
      >
        {p.main_image
          ? <img
            src={p.main_image}
            alt={p.name}
            className="max-w-full max-h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
          : <div className="text-gray-300 text-xs">Sem imagem</div>
        }

        {/* Heart — hidden until hover */}
        <button
          onClick={e => e.preventDefault()}
          aria-label="Favorito"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white shadow-card
                     flex items-center justify-center
                     opacity-0 group-hover:opacity-100
                     transition-opacity duration-200 hover:scale-110"
          style={{ color: P }}
        >
          <Heart className="w-4 h-4" />
        </button>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {p.brand && (
          <div className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: P }}>
            {p.brand.name}
          </div>
        )}
        <Link
          to="/produto/$id"
          params={{ id: p.id }}
          className="text-[12px] font-bold uppercase leading-snug mb-3 hover:underline
                     line-clamp-3 flex-1 text-center"
          style={{ color: "#0F0B1E" }}
        >
          {p.name}
        </Link>

        {/* Prices */}
        <div className="mt-auto text-center">
          {p.old_price && (
            <div className="text-xs text-gray-400 line-through mb-0.5">
              {formatKz(p.old_price)}
            </div>
          )}
          <div className="text-[15px] font-black mb-3" style={{ color: NAVY }}>
            {formatKz(p.price)}
          </div>

          {/* Cart button — hidden until hover, space reserved */}
          <div className="relative h-9">
            <button
              onClick={onAdd}
              className="absolute inset-0 w-full flex items-center justify-center gap-1.5
                         text-[11px] font-black rounded-xl text-white
                         opacity-0 group-hover:opacity-100
                         transition-opacity duration-200 active:scale-95"
              style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              ADICIONAR AO CARRINHO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
