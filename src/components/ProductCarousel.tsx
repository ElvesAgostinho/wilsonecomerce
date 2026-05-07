import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart, Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const AUTO_MS = 3000; // auto-advance every 3 s
const CARD_W = 256;   // card px width
const STEP = 1;       // cards per auto-advance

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
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [paused, setPaused] = useState(false);
  const { addItem } = useCart();

  /* ── scroll helpers ── */
  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scrollBy = useCallback((cards: number) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    let next = el.scrollLeft + cards * (CARD_W + 16); // 16 = gap
    if (next >= max - 2) next = 0;        // wrap around
    if (next < 0) next = max;
    el.scrollTo({ left: next, behavior: "smooth" });
    setTimeout(updateArrows, 350);
  }, [updateArrows]);

  /* ── auto-play ── */
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!paused) scrollBy(STEP);
    }, AUTO_MS);
  }, [paused, scrollBy]);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  /* reset when paused changes */
  useEffect(() => {
    if (!paused) startTimer();
    else if (timerRef.current) clearInterval(timerRef.current);
  }, [paused, startTimer]);

  const SKELETONS = [1, 2, 3, 4];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* LEFT arrow — always visible, dims when at start */}
      <button
        onClick={() => scrollBy(-1)}
        aria-label="Anterior"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-elevated transition-all -translate-x-4"
        style={{
          background: canLeft ? P : "#EDE9F8",
          color: canLeft ? "white" : "#C0B0D8",
        }}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* RIGHT arrow */}
      <button
        onClick={() => scrollBy(1)}
        aria-label="Próximo"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-elevated transition-all translate-x-4"
        style={{
          background: canRight ? P : "#EDE9F8",
          color: canRight ? "white" : "#C0B0D8",
        }}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Track */}
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-2 py-4"
      >
        {isLoading
          ? SKELETONS.map(i => (
            <div key={i}
              className="shrink-0 rounded-2xl bg-gradient-to-b from-purple-50 to-gray-100 animate-pulse"
              style={{ width: CARD_W, height: 330 }}
            />
          ))
          : products.map(p => (
            <ProductCard key={p.id} product={p} onAdd={() =>
              addItem({ id: p.id, name: p.name, price: p.price, image: p.main_image ?? "", qty: 1 })} />
          ))
        }
      </div>
    </div>
  );
}

/* ── Individual product card ── */
function ProductCard({ product: p, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <div
      className="group shrink-0 bg-white rounded-2xl border flex flex-col overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
      style={{ width: CARD_W, borderColor: "#EDE9F8" }}
    >
      {/* Image area */}
      <Link
        to="/produto/$id"
        params={{ id: p.id }}
        className="relative overflow-hidden bg-gray-50 flex items-center justify-center"
        style={{ height: 200 }}
      >
        {p.main_image
          ? <img src={p.main_image} alt={p.name}
            className="max-w-full max-h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500" />
          : <div className="text-gray-300 text-xs text-center">Sem imagem</div>
        }

        {/* Hover overlay: heart button — hidden until hover */}
        <button
          onClick={(e) => e.preventDefault()}
          aria-label="Adicionar aos favoritos"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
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
          className="text-[13px] font-bold uppercase leading-tight mb-3 hover:underline line-clamp-3 flex-1 text-center"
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
          <div className="text-base font-black mb-3" style={{ color: NAVY }}>
            {formatKz(p.price)}
          </div>

          {/* Cart button — hidden until hover */}
          <button
            onClick={onAdd}
            className="w-full flex items-center justify-center gap-2 text-xs font-black py-2.5 rounded-xl text-white opacity-0 group-hover:opacity-100 transition-all duration-200 active:scale-95"
            style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}
          >
            <ShoppingCart className="w-3.5 h-3.5" /> ADICIONAR AO CARRINHO
          </button>

          {/* Static price line shown when not hovered — keeps height stable */}
          <div className="h-9 group-hover:hidden" />
        </div>
      </div>
    </div>
  );
}
