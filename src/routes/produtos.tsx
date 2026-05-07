import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products, brands, categories } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { formatKz } from "@/lib/format";

export const Route = createFileRoute("/produtos")({ component: Listing });

function Listing() {
  const [selBrands, setSelBrands] = useState<string[]>([]);
  const [selCats, setSelCats] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [minRating, setMinRating] = useState(0);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("relevance");

  const filtered = useMemo(() => {
    let r = products.filter((p) =>
      (selBrands.length === 0 || selBrands.includes(p.brand)) &&
      (selCats.length === 0 || selCats.includes(p.category)) &&
      p.price <= maxPrice &&
      p.rating >= minRating &&
      (!inStock || p.stock > 0)
    );
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [selBrands, selCats, maxPrice, minRating, inStock, sort]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, v: string) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Início</Link> / <span className="text-foreground">Produtos</span>
      </nav>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="space-y-6 lg:sticky lg:top-32 self-start">
          <div className="bg-card border rounded-xl p-4">
            <h3 className="font-bold mb-3">Categoria</h3>
            <div className="space-y-1.5 text-sm max-h-60 overflow-auto">
              {categories.map((c) => (
                <label key={c.slug} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={selCats.includes(c.slug)} onChange={() => toggle(selCats, setSelCats, c.slug)} />
                  {c.name}
                </label>
              ))}
            </div>
          </div>
          <div className="bg-card border rounded-xl p-4">
            <h3 className="font-bold mb-3">Marca</h3>
            <div className="space-y-1.5 text-sm max-h-60 overflow-auto">
              {brands.map((b) => (
                <label key={b} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={selBrands.includes(b)} onChange={() => toggle(selBrands, setSelBrands, b)} />
                  {b}
                </label>
              ))}
            </div>
          </div>
          <div className="bg-card border rounded-xl p-4">
            <h3 className="font-bold mb-3">Preço máximo</h3>
            <input type="range" min={50000} max={5000000} step={50000} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-primary" />
            <div className="text-sm font-semibold text-primary mt-1">Até {formatKz(maxPrice)}</div>
          </div>
          <div className="bg-card border rounded-xl p-4">
            <h3 className="font-bold mb-3">Avaliação mínima</h3>
            {[4, 3, 0].map((r) => (
              <label key={r} className="flex items-center gap-2 cursor-pointer text-sm">
                <input type="radio" checked={minRating === r} onChange={() => setMinRating(r)} />
                {r === 0 ? "Todas" : `${r}★ ou mais`}
              </label>
            ))}
          </div>
          <div className="bg-card border rounded-xl p-4">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              Apenas em stock
            </label>
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="text-sm text-muted-foreground">{filtered.length} produtos encontrados</div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-card">
              <option value="relevance">Relevância</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="rating">Melhor avaliação</option>
            </select>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          {filtered.length === 0 && <div className="text-center py-20 text-muted-foreground">Nenhum produto encontrado.</div>}
        </div>
      </div>
    </div>
  );
}
