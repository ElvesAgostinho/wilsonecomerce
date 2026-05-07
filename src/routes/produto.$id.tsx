import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, ShoppingCart, Star, Truck, ShieldCheck, MessageCircle, Download } from "lucide-react";
import { formatKz, whatsappLink } from "@/lib/format";
import { cartActions } from "@/store/cart";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";
import { useProduct, useProducts } from "@/hooks/useProducts";

export const Route = createFileRoute("/produto/$id")({
  component: Detail,
  notFoundComponent: () => <div className="container py-20 text-center">Produto não encontrado.</div>,
});

function Detail() {
  const { id } = Route.useParams();
  const { data: product, isLoading } = useProduct(id);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "downloads" | "reviews">("desc");

  const categoryId = product?.category_id;
  const { data: allProducts = [] } = useProducts({ limit: 20 });
  const related = allProducts
    .filter((p) => p.category_id === categoryId && p.id !== id)
    .slice(0, 4);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="aspect-square rounded-2xl bg-secondary animate-pulse" />
          <div className="space-y-4">
            <div className="h-6 bg-secondary rounded animate-pulse w-1/4" />
            <div className="h-10 bg-secondary rounded animate-pulse" />
            <div className="h-32 bg-secondary rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) throw notFound();

  const brandName = (product as any).brands?.name ?? "";
  const mainImage = product.main_image ?? "";
  const oldPrice = product.old_price;
  const off = oldPrice ? Math.round((1 - product.price / oldPrice) * 100) : 0;

  const cartProduct = {
    ...product,
    image: mainImage,
    brand: brandName,
    category: (product as any).categories?.slug ?? "",
    reviews: product.reviews_count,
    oldPrice,
    flash: product.is_flash,
    description: product.description ?? "",
  } as any;

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Início</Link> / <Link to="/produtos" className="hover:text-primary">Produtos</Link> / <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-secondary border">
            <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {(product.images?.length > 0 ? product.images : [mainImage, mainImage, mainImage, mainImage]).slice(0, 4).map((img, i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden bg-secondary border cursor-pointer hover:border-primary">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold text-primary uppercase mb-1">{brandName}</div>
          <h1 className="text-2xl md:text-3xl font-extrabold mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 text-sm mb-4">
            <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-warning text-warning" : "text-muted"}`} />)}</div>
            <span className="text-muted-foreground">{product.rating} · {product.reviews_count} avaliações</span>
            <span className="text-muted-foreground">SKU: {product.sku}</span>
          </div>

          <div className="bg-secondary rounded-xl p-5 mb-4">
            {oldPrice && <div className="text-sm text-muted-foreground line-through">{formatKz(oldPrice)}</div>}
            <div className="flex items-baseline gap-3">
              <div className="text-4xl font-extrabold text-primary">{formatKz(product.price)}</div>
              {off > 0 && <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">-{off}%</span>}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Preço com IVA · Sem IVA: {formatKz(Math.round(product.price / 1.14))}</div>
            <div className={`text-sm mt-2 font-medium ${product.stock > 0 ? "text-success" : "text-destructive"}`}>
              {product.stock > 0 ? `✓ Em stock · ${product.stock} unidades disponíveis` : "Esgotado"}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2">−</button>
              <span className="px-4 font-semibold">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3 py-2">+</button>
            </div>
            <button
              onClick={() => { cartActions.add(cartProduct, qty); toast.success("Adicionado ao carrinho"); }}
              disabled={product.stock === 0}
              className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary-dark flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ShoppingCart className="w-5 h-5" /> Adicionar ao carrinho
            </button>
            <button onClick={() => cartActions.toggleWish(product.id)} className="border rounded-lg p-3 hover:border-primary">
              <Heart className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Link to="/checkout" onClick={() => cartActions.add(cartProduct, qty)} className="bg-foreground text-background font-semibold py-3 rounded-lg text-center hover:opacity-90">Comprar agora</Link>
            <a href={whatsappLink(`Pedido de cotação: ${product.name} (SKU ${product.sku})`)} target="_blank" rel="noreferrer"
              className="bg-whatsapp text-white font-semibold py-3 rounded-lg text-center hover:opacity-90 flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" /> Solicitar cotação
            </a>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-primary" /> Entrega Luanda 24-48h · Restante país 3-5 dias</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Garantia oficial do fabricante · 12 meses</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 border-b flex gap-2 overflow-x-auto scrollbar-hide">
        {[
          ["desc", "Descrição"],
          ["specs", "Especificações"],
          ["downloads", "Downloads"],
          ["reviews", `Avaliações (${product.reviews_count})`],
        ].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k as never)}
            className={`px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 ${tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="py-6 text-sm text-foreground/80">
        {tab === "desc" && <p>{product.description} Equipamento original com garantia oficial e suporte técnico em português. Adequado para empresas, ISPs e integradores em Angola.</p>}
        {tab === "specs" && (
          <table className="w-full max-w-xl text-sm">
            <tbody>
              {[
                ["Marca", brandName],
                ["SKU", product.sku],
                ["Categoria", (product as any).categories?.name ?? ""],
                ["Stock", `${product.stock} unidades`],
                ["Garantia", "12 meses"],
                ["Origem", "Importado oficial"],
                ...(product.specs ? Object.entries(product.specs).map(([k, v]) => [k, String(v)]) : []),
              ].map(([k, v]) => (
                <tr key={k} className="border-b"><td className="py-2 font-semibold w-1/3">{k}</td><td className="py-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === "downloads" && (
          <div className="space-y-2">
            {["Datasheet técnico (PDF)", "Manual de instalação (PDF)", "Guia de configuração rápida (PDF)"].map((d) => (
              <a key={d} href="#" className="flex items-center gap-2 p-3 border rounded-lg hover:border-primary">
                <Download className="w-4 h-4 text-primary" /> {d}
              </a>
            ))}
          </div>
        )}
        {tab === "reviews" && (
          <div className="space-y-3">
            {[
              { n: "António M.", r: 5, t: "Produto chegou rápido e funciona perfeitamente. Recomendo!" },
              { n: "Sofia L.", r: 4, t: "Bom produto, instalação simples. Apoio técnico foi muito útil." },
            ].map((rv, i) => (
              <div key={i} className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="font-semibold text-sm">{rv.n}</div>
                  <div className="text-warning text-xs">{"★".repeat(rv.r)}</div>
                </div>
                <p className="text-sm text-muted-foreground">{rv.t}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-extrabold mb-4">Produtos relacionados</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
