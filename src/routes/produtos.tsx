import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { formatKz } from "@/lib/format";
import { useProducts, useCategories, useBrands } from "@/hooks/useProducts";
import { SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/produtos")({ component: Listing });

/* ─── FilterSidebar fora do componente pai — evita remontagem a cada render ─── */
interface FilterProps {
  categories: Array<{ slug: string; name: string }>;
  brands: Array<{ slug: string; name: string }>;
  selCats: string[];
  selBrands: string[];
  maxPrice: number;
  minRating: number;
  inStock: boolean;
  onToggleCat: (slug: string) => void;
  onToggleBrand: (name: string) => void;
  onMaxPrice: (v: number) => void;
  onMinRating: (v: number) => void;
  onInStock: (v: boolean) => void;
  onClear: () => void;
}

function FilterSidebar({
  categories, brands, selCats, selBrands,
  maxPrice, minRating, inStock,
  onToggleCat, onToggleBrand, onMaxPrice, onMinRating, onInStock, onClear,
}: FilterProps) {
  const hasFilters = selBrands.length > 0 || selCats.length > 0 || minRating > 0 || inStock;
  return (
    <aside className="space-y-4">
      <div className="bg-card border rounded-xl p-4">
        <h3 className="font-bold mb-3">Categoria</h3>
        <div className="space-y-1.5 text-sm max-h-60 overflow-auto">
          {categories.map((c) => (
            <label key={c.slug} className="flex items-center gap-2 cursor-pointer hover:text-primary">
              <input type="checkbox" checked={selCats.includes(c.slug)} onChange={() => onToggleCat(c.slug)} className="accent-primary" />
              {c.name}
            </label>
          ))}
        </div>
      </div>
      <div className="bg-card border rounded-xl p-4">
        <h3 className="font-bold mb-3">Marca</h3>
        <div className="space-y-1.5 text-sm max-h-60 overflow-auto">
          {brands.map((b) => (
            <label key={b.slug} className="flex items-center gap-2 cursor-pointer hover:text-primary">
              <input type="checkbox" checked={selBrands.includes(b.name)} onChange={() => onToggleBrand(b.name)} className="accent-primary" />
              {b.name}
            </label>
          ))}
        </div>
      </div>
      <div className="bg-card border rounded-xl p-4">
        <h3 className="font-bold mb-3">Preço máximo</h3>
        <input type="range" min={50000} max={5000000} step={50000} value={maxPrice} onChange={(e) => onMaxPrice(+e.target.value)} className="w-full accent-primary" />
        <div className="text-sm font-semibold text-primary mt-1">Até {formatKz(maxPrice)}</div>
      </div>
      <div className="bg-card border rounded-xl p-4">
        <h3 className="font-bold mb-3">Avaliação mínima</h3>
        {[4, 3, 0].map((r) => (
          <label key={r} className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="radio" checked={minRating === r} onChange={() => onMinRating(r)} className="accent-primary" />
            {r === 0 ? "Todas" : `${r}★ ou mais`}
          </label>
        ))}
      </div>
      <div className="bg-card border rounded-xl p-4">
        <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
          <input type="checkbox" checked={inStock} onChange={(e) => onInStock(e.target.checked)} className="accent-primary" />
          Apenas em stock
        </label>
      </div>
      {hasFilters && (
        <button onClick={onClear} className="w-full py-2 text-sm text-destructive border border-destructive rounded-lg hover:bg-destructive/10">
          Limpar filtros
        </button>
      )}
    </aside>
  );
}

/* ─── Listing ────────────────────────────────────────────────── */
function Listing() {
  const [selBrands, setSelBrands] = useState<string[]>([]);
  const [selCats, setSelCats]     = useState<string[]>([]);
  const [maxPrice, setMaxPrice]   = useState(5000000);
  const [minRating, setMinRating] = useState(0);
  const [inStock, setInStock]     = useState(false);
  const [sort, setSort]           = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const { data: allProducts = [], isLoading } = useProducts({ limit: 200 });
  const { data: categories = [] } = useCategories();
  const { data: brands = [] }     = useBrands();

  const filtered = useMemo(() => {
    let r = allProducts.filter((p) => {
      const brandName = (p as any).brands?.name ?? "";
      const catSlug   = (p as any).categories?.slug ?? "";
      return (
        (selBrands.length === 0 || selBrands.includes(brandName)) &&
        (selCats.length === 0   || selCats.includes(catSlug)) &&
        p.price <= maxPrice &&
        p.rating >= minRating &&
        (!inStock || p.stock > 0)
      );
    });
    if (sort === "price-asc")  r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating")     r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [allProducts, selBrands, selCats, maxPrice, minRating, inStock, sort]);

  const toggleCat   = (slug: string) => setSelCats(p => p.includes(slug) ? p.filter(x => x !== slug) : [...p, slug]);
  const toggleBrand = (name: string) => setSelBrands(p => p.includes(name) ? p.filter(x => x !== name) : [...p, name]);
  const clearAll    = () => { setSelBrands([]); setSelCats([]); setMinRating(0); setInStock(false); setMaxPrice(5000000); };

  const filterProps: FilterProps = {
    categories, brands, selCats, selBrands, maxPrice, minRating, inStock,
    onToggleCat: toggleCat, onToggleBrand: toggleBrand,
    onMaxPrice: setMaxPrice, onMinRating: setMinRating,
    onInStock: setInStock, onClear: clearAll,
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Início</Link> / <span className="text-foreground">Produtos</span>
      </nav>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Desktop filters */}
        <div className="hidden lg:block lg:sticky lg:top-32 self-start">
          <FilterSidebar {...filterProps} />
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <button onClick={() => setShowFilters(s => !s)} className="lg:hidden flex items-center gap-2 border rounded-lg px-3 py-2 text-sm">
                <SlidersHorizontal className="w-4 h-4" /> Filtros
              </button>
              <div className="text-sm text-muted-foreground">
                {isLoading ? "A carregar..." : `${filtered.length} produtos encontrados`}
              </div>
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-card">
              <option value="relevance">Relevância</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="rating">Melhor avaliação</option>
            </select>
          </div>

          {/* Mobile filters */}
          {showFilters && (
            <div className="lg:hidden mb-4">
              <FilterSidebar {...filterProps} />
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {isLoading
              ? [1,2,3,4,5,6].map(i => <div key={i} className="bg-card border rounded-xl h-64 animate-pulse" />)
              : filtered.slice(0, visibleCount).map((p) => <ProductCard key={p.id} product={p} />)
            }
          </div>

          {!isLoading && filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              Nenhum produto encontrado com os filtros seleccionados.
            </div>
          )}

          {/* Carregar mais */}
          {!isLoading && visibleCount < filtered.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setVisibleCount(v => v + 12)}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-white text-sm transition-all hover:opacity-90 active:scale-[0.98] shadow-lg"
                style={{ background: "linear-gradient(135deg, #4338CA, #6B21A8)" }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v8M8 12h8" />
                </svg>
                Carregar mais novidades ({visibleCount}/{filtered.length})
              </button>
            </div>
          )}
          {!isLoading && visibleCount >= filtered.length && filtered.length > 12 && (
            <div className="text-center mt-6 text-sm text-gray-400 font-medium">
              ✓ Todos os {filtered.length} produtos carregados
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
