import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Heart, ShoppingCart, Star, Truck, ShieldCheck, MessageCircle,
  Minus, Plus, ArrowRight, CheckCircle2, Package, Headphones,
  Award, Lock, Zap, ChevronRight,
} from "lucide-react";
import { formatKz, whatsappLink } from "@/lib/format";
import { cartActions } from "@/store/cart";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";
import { useProduct, useProducts } from "@/hooks/useProducts";

export const Route = createFileRoute("/produto/$id")({
  component: Detail,
  notFoundComponent: () => (
    <div className="container py-20 text-center">
      <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
      <p className="text-xl font-bold">Produto não encontrado.</p>
      <Link to="/produtos" className="text-primary font-semibold mt-2 inline-block">← Ver todos os produtos</Link>
    </div>
  ),
});

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";

const TRUST = [
  { Icon: Lock, label: "Pagamento Seguro", sub: "Transferência bancária protegida" },
  { Icon: Truck, label: "Entrega Segura", sub: "Luanda 24-48h · País 3-5 dias" },
  { Icon: Headphones, label: "Suporte Técnico", sub: "Equipa especializada 3ADM" },
  { Icon: Award, label: "Garantia Oficial", sub: "12 meses do fabricante" },
  { Icon: ShieldCheck, label: "Compra Protegida", sub: "Produto 100% original" },
  { Icon: Zap, label: "Instalação Inclusa", sub: "Serviço técnico disponível" },
];

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-red-100 text-red-700">Esgotado</span>;
  if (stock <= 3) return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700">⚠ Últimas {stock} unidades</span>;
  if (stock <= 10) return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">Stock baixo · {stock} unidades</span>;
  return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-green-100 text-green-700"><CheckCircle2 className="w-3 h-3" /> Em stock · {stock} unidades</span>;
}

function Detail() {
  const { id } = Route.useParams();
  const { data: product, isLoading } = useProduct(id);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "info" | "reviews">("desc");
  const [activeImg, setActiveImg] = useState(0);
  const [wished, setWished] = useState(false);

  const categoryId = product?.category_id;
  const brandId = (product as any)?.brand_id;
  const { data: allProducts = [] } = useProducts({ limit: 20 });
  const related = allProducts
    .filter((p) => (p.category_id === categoryId || (p as any).brand_id === brandId) && p.id !== id)
    .slice(0, 4);

  if (isLoading) return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-3">
          <div className="aspect-square rounded-2xl bg-gray-100 animate-pulse" />
          <div className="grid grid-cols-4 gap-2">{[1,2,3,4].map(i => <div key={i} className="aspect-square rounded-xl bg-gray-100 animate-pulse" />)}</div>
        </div>
        <div className="space-y-4">
          {[1,2,3,4,5].map(i => <div key={i} className="h-8 bg-gray-100 rounded-xl animate-pulse" style={{ width: `${[40,80,60,90,50][i-1]}%` }} />)}
        </div>
      </div>
    </div>
  );

  if (!product) throw notFound();

  const brandName = (product as any).brands?.name ?? "";
  const catName = (product as any).categories?.name ?? "";
  const catSlug = (product as any).categories?.slug ?? "produtos";
  const images = [product.main_image, ...(product.images ?? [])].filter(Boolean) as string[];
  if (images.length === 0) images.push("https://placehold.co/600x600/1A1F6E/F5C400?text=3ADM");
  const oldPrice = product.old_price;
  const off = oldPrice ? Math.round((1 - product.price / oldPrice) * 100) : 0;

  const cartProduct = {
    ...product, image: images[0], brand: brandName,
    category: catSlug, reviews: product.reviews_count,
    oldPrice, flash: product.is_flash, description: product.description ?? "",
  } as any;

  const specs = [
    ["Marca", brandName],
    ["SKU / Referência", product.sku],
    ["Categoria", catName],
    ["Stock", `${product.stock} unidades`],
    ["Garantia", "12 meses — Garantia do Fabricante"],
    ["Origem", "Importado Oficial"],
    ...(product.specs ? Object.entries(product.specs).map(([k, v]) => [k, String(v)]) : []),
  ].filter(([, v]) => v);

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap">
            <Link to="/" className="hover:text-primary transition-colors">Início</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/produtos" className="hover:text-primary transition-colors">Produtos</Link>
            {catName && (<><ChevronRight className="w-3 h-3" /><span className="text-gray-500">{catName}</span></>)}
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-700 font-semibold line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main product area */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">

          {/* ── LEFT: Gallery ── */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden border-2 bg-gray-50 group"
              style={{ borderColor: "#EDE9F8" }}>
              <img
                src={images[activeImg]}
                alt={product.name}
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              />
              {off > 0 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-black text-white" style={{ background: P }}>
                  -{off}%
                </div>
              )}
              {product.is_flash && (
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-black" style={{ background: GOLD, color: DARK }}>
                  FLASH
                </div>
              )}
              <button
                onClick={() => { setWished(!wished); cartActions.toggleWish(product.id); }}
                className={`absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${wished ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-500"}`}>
                <Heart className={`w-5 h-5 ${wished ? "fill-white" : ""}`} />
              </button>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.slice(0, 4).map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? "border-primary shadow-md" : "border-gray-100 hover:border-primary/40"}`}>
                    <img src={img} alt="" className="w-full h-full object-contain p-1" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust blocks mobile */}
            <div className="lg:hidden grid grid-cols-2 gap-2 mt-2">
              {TRUST.slice(0, 4).map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 border">
                  <Icon className="w-4 h-4 shrink-0" style={{ color: P }} />
                  <span className="text-xs font-semibold text-gray-700">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Info ── */}
          <div className="space-y-5">
            {/* Brand + category */}
            <div className="flex items-center gap-2 flex-wrap">
              {brandName && (
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: "#F5F0FF", color: P }}>
                  {brandName}
                </span>
              )}
              {catName && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-gray-500 bg-gray-100">{catName}</span>
              )}
            </div>

            {/* Name */}
            <h1 className="text-2xl md:text-3xl font-black leading-tight" style={{ color: DARK }}>{product.name}</h1>

            {/* Rating + SKU */}
            <div className="flex items-center gap-4 text-sm flex-wrap">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                ))}
                <span className="ml-1 text-gray-500">{product.rating} ({product.reviews_count} avaliações)</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-gray-400 text-xs">REF: <span className="font-bold text-gray-600">{product.sku}</span></span>
            </div>

            {/* Price block */}
            <div className="rounded-2xl p-5 border-2" style={{ borderColor: "#EDE9F8", background: "linear-gradient(135deg, #FAFAFE, #F5F0FF)" }}>
              {oldPrice && (
                <div className="text-sm text-gray-400 line-through mb-1">{formatKz(oldPrice)}</div>
              )}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black" style={{ color: P }}>{formatKz(product.price)}</span>
                {off > 0 && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-black text-white" style={{ background: P }}>POUPA {off}%</span>
                )}
              </div>
              <div className="text-xs text-gray-400 mt-1">Preço com IVA · Sem IVA: {formatKz(Math.round(product.price / 1.14))}</div>
              <div className="mt-3">
                <StockBadge stock={product.stock} />
              </div>
            </div>

            {/* Short description */}
            {product.description && (
              <p className="text-sm text-gray-600 leading-relaxed border-l-4 pl-4" style={{ borderColor: GOLD }}>
                {product.description.slice(0, 200)}{product.description.length > 200 ? "..." : ""}
              </p>
            )}

            {/* Qty + Add to cart */}
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border-2 overflow-hidden" style={{ borderColor: "#EDE9F8" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-3 hover:bg-purple-50 transition-colors font-bold text-gray-600">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 font-black text-lg" style={{ color: DARK }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  disabled={product.stock === 0}
                  className="px-4 py-3 hover:bg-purple-50 transition-colors font-bold text-gray-600 disabled:opacity-30">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => { cartActions.add(cartProduct, qty); toast.success(`${product.name} adicionado ao carrinho!`); }}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black text-sm text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                <ShoppingCart className="w-5 h-5" />
                {product.stock === 0 ? "Esgotado" : "Adicionar ao Carrinho"}
              </button>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Link to="/checkout" onClick={() => { if (product.stock > 0) cartActions.add(cartProduct, qty); }}
                className="flex items-center justify-center gap-2 py-3 rounded-xl font-black text-sm text-white transition-all hover:opacity-90"
                style={{ background: GOLD, color: DARK }}>
                <Zap className="w-4 h-4" /> Comprar Agora
              </Link>
              <Link to="/cotacao"
                className="flex items-center justify-center gap-2 py-3 rounded-xl font-black text-sm border-2 hover:bg-purple-50 transition-all"
                style={{ borderColor: P, color: P }}>
                <ArrowRight className="w-4 h-4" /> Solicitar Cotação
              </Link>
            </div>

            <a href={whatsappLink(`Olá 3ADM! Tenho interesse no produto: ${product.name} (Ref: ${product.sku}). Podem fornecer mais informações?`)}
              target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-black text-sm text-white transition-all hover:opacity-90"
              style={{ background: "#25D366" }}>
              <MessageCircle className="w-5 h-5" /> Falar com Especialista via WhatsApp
            </a>

            {/* Delivery info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Truck className="w-4 h-4 shrink-0" style={{ color: P }} />
                <span>Entrega Luanda <strong>24–48h</strong> · Restante país 3–5 dias úteis</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: P }} />
                <span>Garantia oficial do fabricante · <strong>12 meses</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* ── TRUST BLOCKS ── */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRUST.map(({ Icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center text-center p-4 rounded-2xl border hover:shadow-md transition-all group"
              style={{ borderColor: "#EDE9F8" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                style={{ background: "linear-gradient(135deg, #F5F0FF, #EDE9F8)" }}>
                <Icon className="w-6 h-6" style={{ color: P }} />
              </div>
              <div className="text-xs font-black mb-1" style={{ color: DARK }}>{label}</div>
              <div className="text-[11px] text-gray-400 leading-tight">{sub}</div>
            </div>
          ))}
        </div>

        {/* ── TABS ── */}
        <div className="mt-12">
          <div className="flex gap-1 border-b overflow-x-auto scrollbar-hide">
            {[
              ["desc", "Descrição"],
              ["specs", "Especificações Técnicas"],
              ["info", "Informações & Garantia"],
              ["reviews", `Avaliações (${product.reviews_count})`],
            ].map(([k, l]) => (
              <button key={k} onClick={() => setTab(k as any)}
                className={`px-5 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${tab === k ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-gray-700"}`}>
                {l}
              </button>
            ))}
          </div>

          <div className="py-8">
            {/* Description */}
            {tab === "desc" && (
              <div className="max-w-3xl">
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                  <p>{product.description || "Equipamento original com garantia oficial e suporte técnico em português. Adequado para empresas, ISPs e integradores em Angola."}</p>
                </div>
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {[
                    "Produto 100% original e certificado",
                    "Garantia oficial do fabricante",
                    "Suporte técnico especializado 3ADM",
                    "Compatível com redes empresariais angolanas",
                    "Documentação técnica em português",
                    "Instalação e configuração disponível",
                  ].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-green-500" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specs */}
            {tab === "specs" && (
              <div className="max-w-2xl">
                <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "#EDE9F8" }}>
                  {specs.map(([k, v], i) => (
                    <div key={k} className={`grid grid-cols-2 ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                      <div className="px-5 py-3.5 text-sm font-bold text-gray-700 border-r" style={{ borderColor: "#EDE9F8" }}>{k}</div>
                      <div className="px-5 py-3.5 text-sm text-gray-600">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Info */}
            {tab === "info" && (
              <div className="max-w-3xl grid sm:grid-cols-2 gap-6">
                {[
                  { title: "Garantia", content: "12 meses de garantia oficial do fabricante. Em caso de defeito, a 3ADM coordena todo o processo de substituição ou reparação sem custo adicional." },
                  { title: "Suporte Técnico", content: "Equipa técnica certificada disponível de segunda a sábado das 08h às 17h via WhatsApp, telefone ou presencial em Luanda." },
                  { title: "Formas de Pagamento", content: "Transferência bancária (BAI, BFA, BIC, BNA), Multicaixa Express, ou pagamento presencial. Emitimos factura fiscal." },
                  { title: "Entrega", content: "Luanda: 24–48 horas úteis. Províncias: 3–5 dias úteis via transportadora parceira. Consulte disponibilidade para a sua localização." },
                  { title: "Devolução", content: "Produto com defeito de fábrica tem direito a substituição imediata em até 7 dias após a compra, mediante apresentação da factura." },
                  { title: "Instalação", content: "Serviço de instalação e configuração disponível para Luanda. Consulte preços com a nossa equipa técnica." },
                ].map(({ title, content }) => (
                  <div key={title} className="p-5 rounded-2xl border" style={{ borderColor: "#EDE9F8" }}>
                    <h3 className="font-black text-sm mb-2" style={{ color: P }}>{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Reviews */}
            {tab === "reviews" && (
              <div className="max-w-2xl space-y-4">
                {product.reviews_count === 0 ? (
                  <div className="text-center py-10 text-gray-400">
                    <Star className="w-10 h-10 mx-auto mb-3 opacity-20" />
                    <p className="font-semibold">Ainda sem avaliações.</p>
                    <p className="text-sm mt-1">Seja o primeiro a avaliar este produto!</p>
                  </div>
                ) : (
                  [
                    { n: "António M.", r: 5, t: "Produto chegou rápido e funciona perfeitamente. Recomendo a todos!" },
                    { n: "Sofia L.", r: 4, t: "Bom produto, instalação simples. Apoio técnico da 3ADM foi muito útil." },
                  ].map((rv, i) => (
                    <div key={i} className="border rounded-2xl p-5" style={{ borderColor: "#EDE9F8" }}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ background: P }}>
                          {rv.n[0]}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{rv.n}</div>
                          <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= rv.r ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />)}</div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{rv.t}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── RELATED PRODUCTS ── */}
        {related.length > 0 && (
          <section className="mt-12 pt-12 border-t">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: P }}>VEJA TAMBÉM</div>
                <h2 className="text-2xl font-black" style={{ color: DARK }}>Produtos Relacionados</h2>
              </div>
              <Link to="/produtos" className="hidden md:flex items-center gap-1 text-sm font-black hover:underline" style={{ color: P }}>
                Ver todos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
