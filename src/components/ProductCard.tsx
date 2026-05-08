import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/supabase";
import { formatKz } from "@/lib/format";
import { cartActions, useCart } from "@/store/cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist } = useCart();
  const wished = wishlist.includes(product.id);
  const oldPrice = product.old_price ?? (product as any).oldPrice;
  const mainImage = product.main_image ?? (product as any).image;
  const brandName = (product as any).brands?.name ?? (product as any).brand ?? "";
  const off = oldPrice ? Math.round((1 - product.price / oldPrice) * 100) : 0;

  // Adapt product for cart (cart uses legacy Product type)
  const cartProduct = {
    ...product,
    image: mainImage,
    brand: brandName,
    category: (product as any).categories?.slug ?? "",
    reviews: product.reviews_count,
    oldPrice: oldPrice,
    flash: product.is_flash,
    description: product.description ?? "",
  } as any;

  return (
    <div className="group bg-card border rounded-xl overflow-hidden hover:shadow-elevated transition-all flex flex-col">
      <div className="relative aspect-square bg-secondary overflow-hidden">
        <Link to="/produto/$id" params={{ id: product.id }}>
          {mainImage ? (
            <img
              src={mainImage}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.parentElement?.querySelector(".img-placeholder")?.classList.remove("hidden");
              }}
            />
          ) : null}
          {/* Placeholder shown when no image or image fails */}
          <div className={`img-placeholder absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 ${mainImage ? "hidden" : ""}`}>
            <svg className="w-14 h-14 mb-2 opacity-25" viewBox="0 0 24 24" fill="none" stroke="#6B21A8" strokeWidth="1.2">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <path d="M21 15l-5-5L5 21"/>
            </svg>
            <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest">Sem imagem</span>
          </div>
        </Link>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary text-primary-foreground">
              {product.badge}
            </span>
          )}
          {off > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-destructive text-destructive-foreground">
              -{off}%
            </span>
          )}
        </div>
        <button
          onClick={() => {
            cartActions.toggleWish(product.id);
            toast.success(wished ? "Removido dos desejos" : "Adicionado aos desejos");
          }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background"
        >
          <Heart className={`w-4 h-4 ${wished ? "fill-destructive text-destructive" : ""}`} />
        </button>
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <div className="text-xs text-muted-foreground">{brandName}</div>
        <Link
          to="/produto/$id"
          params={{ id: product.id }}
          className="text-sm font-medium line-clamp-2 hover:text-primary min-h-[2.5rem]"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-1 text-xs">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-3 h-3 ${s <= Math.round(product.rating) ? "fill-warning text-warning" : "text-muted"}`}
              />
            ))}
          </div>
          <span className="text-muted-foreground">({product.reviews_count})</span>
        </div>
        <div className="mt-auto pt-2">
          {oldPrice && (
            <div className="text-xs text-muted-foreground line-through">{formatKz(oldPrice)}</div>
          )}
          <div className="text-lg font-bold text-primary">{formatKz(product.price)}</div>
          <div className={`text-[11px] ${product.stock > 0 ? "text-success" : "text-destructive"}`}>
            {product.stock > 0 ? `Em stock · ${product.stock} unidades` : "Esgotado"}
          </div>
        </div>
        <button
          onClick={() => {
            cartActions.add(cartProduct);
            toast.success("Adicionado ao carrinho");
          }}
          disabled={product.stock === 0}
          className="mt-2 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock > 0 ? "Adicionar" : "Avisar-me"}
        </button>
      </div>
    </div>
  );
}
