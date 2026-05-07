import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";

const P = "#6B21A8";
const NAVY = "#1A1F6E";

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
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const { addItem } = useCart();

  const CARD_W = 260; // card width + gap

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -CARD_W * 2 : CARD_W * 2, behavior: "smooth" });
    setTimeout(() => {
      setCanLeft(el.scrollLeft > 0);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    }, 350);
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const SKELETONS = [1, 2, 3, 4];

  return (
    <div className="relative">
      {/* LEFT arrow */}
      <button
        onClick={() => scroll("left")}
        disabled={!canLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-elevated transition-all -translate-x-5"
        style={{
          background: canLeft ? P : "#E5E0F0",
          color: canLeft ? "white" : "#aaa",
          opacity: canLeft ? 1 : 0.4,
        }}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* RIGHT arrow */}
      <button
        onClick={() => scroll("right")}
        disabled={!canRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-elevated transition-all translate-x-5"
        style={{
          background: canRight ? P : "#E5E0F0",
          color: canRight ? "white" : "#aaa",
          opacity: canRight ? 1 : 0.4,
        }}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Track */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-1 py-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {isLoading
          ? SKELETONS.map(i => (
            <div key={i} className="shrink-0 rounded-2xl bg-gray-100 animate-pulse"
              style={{ width: 240, height: 320, scrollSnapAlign: "start" }} />
          ))
          : products.map(p => (
            <div
              key={p.id}
              className="group shrink-0 bg-white rounded-2xl border flex flex-col overflow-hidden hover:shadow-elevated transition-all hover:-translate-y-1"
              style={{ width: 240, scrollSnapAlign: "start", borderColor: "#E5E0F0" }}
            >
              {/* Image */}
              <Link to="/produto/$id" params={{ id: p.id }} className="block relative overflow-hidden bg-gray-50"
                style={{ height: 190 }}>
                {p.main_image
                  ? <img src={p.main_image} alt={p.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-400" />
                  : <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">Sem imagem</div>
                }
              </Link>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                {p.brand && (
                  <div className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: P }}>
                    {p.brand.name}
                  </div>
                )}
                <Link to="/produto/$id" params={{ id: p.id }}
                  className="text-sm font-bold text-center uppercase leading-tight mb-3 hover:underline line-clamp-3 flex-1"
                  style={{ color: "#0F0B1E" }}>
                  {p.name}
                </Link>

                {/* Price */}
                <div className="mt-auto">
                  {p.old_price && (
                    <div className="text-xs text-gray-400 line-through text-center">
                      {formatKz(p.old_price)}
                    </div>
                  )}
                  <div className="text-base font-black text-center mb-3" style={{ color: NAVY }}>
                    {formatKz(p.price)}
                  </div>
                  <button
                    onClick={() => addItem({ id: p.id, name: p.name, price: p.price, image: p.main_image ?? "", qty: 1 })}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black py-2.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-95"
                    style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> ADICIONAR
                  </button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
