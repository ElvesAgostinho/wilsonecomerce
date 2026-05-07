import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, User, Search, Menu, ChevronDown, Mic, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/store/cart";
import { useCategories, useProductSearch } from "@/hooks/useProducts";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { formatKz } from "@/lib/format";

export function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const [open, setOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [searchQ, setSearchQ] = useState("");
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: categories = [] } = useCategories();
  const { data: searchResults = [] } = useProductSearch(searchQ);
  const { user, profile, isAdmin, signOut } = useAuth();

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-background border-b">
      {bannerVisible && (
        <div className="bg-primary text-primary-foreground text-xs sm:text-sm py-2 px-4 text-center relative">
          🚚 Envio gratuito em Luanda para compras acima de 50.000 Kz · Suporte WhatsApp 24/7
          <button onClick={() => setBannerVisible(false)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100">✕</button>
        </div>
      )}
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">W</div>
          <div className="font-bold text-lg leading-none">
            Wilson <span className="text-primary">Store</span>
          </div>
        </Link>

        {/* Search bar with live results */}
        <div className="hidden md:flex flex-1 max-w-2xl relative" ref={searchRef}>
          <div className="flex w-full rounded-lg border overflow-hidden focus-within:ring-2 focus-within:ring-ring">
            <select className="bg-secondary px-3 text-sm border-r outline-none">
              <option>Tudo</option>
              {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
            </select>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                className="w-full pl-9 pr-9 py-2 text-sm outline-none"
                placeholder="Procurar produtos, marcas, SKU..."
                value={searchQ}
                onChange={(e) => { setSearchQ(e.target.value); setShowResults(true); }}
                onFocus={() => searchQ.length >= 2 && setShowResults(true)}
              />
              <Mic className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground cursor-pointer" />
            </div>
            <button className="bg-primary text-primary-foreground px-4 text-sm font-medium hover:bg-primary-dark">Buscar</button>
          </div>
          {/* Live search dropdown */}
          {showResults && searchQ.length >= 2 && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-xl shadow-elevated z-50 overflow-hidden">
              {searchResults.slice(0, 6).map((p: any) => (
                <Link
                  key={p.id}
                  to="/produto/$id"
                  params={{ id: p.id }}
                  onClick={() => { setShowResults(false); setSearchQ(""); }}
                  className="flex items-center gap-3 p-3 hover:bg-accent border-b last:border-0"
                >
                  {p.main_image && <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded" />}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium line-clamp-1">{p.name}</div>
                    <div className="text-xs text-primary font-semibold">{formatKz(p.price)}</div>
                  </div>
                </Link>
              ))}
              <Link to="/produtos" onClick={() => setShowResults(false)} className="block p-3 text-center text-xs text-primary font-semibold hover:bg-accent">
                Ver todos os resultados →
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <Link to="/conta" className="p-2 hover:bg-accent rounded-lg hidden sm:flex"><Heart className="w-5 h-5" /></Link>
          <Link to="/carrinho" className="p-2 hover:bg-accent rounded-lg relative">
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && <span className="absolute -top-0.5 -right-0.5 bg-destructive text-destructive-foreground text-[10px] rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">{count}</span>}
          </Link>

          {user ? (
            <div className="hidden sm:flex items-center gap-1">
              {isAdmin && (
                <Link to="/admin" className="px-3 py-1.5 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark">Admin</Link>
              )}
              <Link to="/conta" className="p-2 hover:bg-accent rounded-lg flex items-center gap-1.5">
                <User className="w-5 h-5" />
                <span className="text-xs font-medium hidden xl:block">{profile?.full_name?.split(" ")[0]}</span>
              </Link>
              <button onClick={() => signOut()} className="p-2 hover:bg-accent rounded-lg hidden sm:flex" title="Sair">
                <LogOut className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1">
              <Button variant="outline" size="sm" asChild className="hidden lg:inline-flex ml-2">
                <Link to="/conta">Entrar</Link>
              </Button>
              <Button size="sm" asChild className="hidden lg:inline-flex">
                <Link to="/conta">Registar</Link>
              </Button>
            </div>
          )}

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2"><Menu className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input className="w-full pl-9 pr-3 py-2 text-sm outline-none border rounded-lg" placeholder="Procurar..." />
        </div>
      </div>

      {/* Nav bar */}
      <nav className="bg-primary text-primary-foreground hidden lg:block">
        <div className="container mx-auto px-4 flex items-center gap-1 overflow-x-auto scrollbar-hide">
          <Link to="/produtos" className="flex items-center gap-1 px-3 py-2.5 text-sm font-medium hover:bg-primary-dark whitespace-nowrap">
            <Menu className="w-4 h-4" /> Todas as categorias <ChevronDown className="w-3 h-3" />
          </Link>
          {categories.slice(0, 8).map((c) => (
            <Link key={c.slug} to="/produtos" search={{ cat: c.slug } as never} className="px-3 py-2.5 text-sm hover:bg-primary-dark whitespace-nowrap">
              {c.name}
            </Link>
          ))}
          <Link to="/b2b" className="px-3 py-2.5 text-sm hover:bg-primary-dark whitespace-nowrap ml-auto font-semibold">Empresas / B2B</Link>
          <Link to="/blog" className="px-3 py-2.5 text-sm hover:bg-primary-dark whitespace-nowrap">Blog</Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t bg-background">
          {categories.map((c) => (
            <Link key={c.slug} to="/produtos" onClick={() => setOpen(false)} className="block px-4 py-3 border-b text-sm">{c.name}</Link>
          ))}
          <Link to="/b2b" onClick={() => setOpen(false)} className="block px-4 py-3 border-b text-sm font-semibold text-primary">Empresas / B2B</Link>
          <Link to="/blog" onClick={() => setOpen(false)} className="block px-4 py-3 border-b text-sm">Blog</Link>
          <Link to="/contacto" onClick={() => setOpen(false)} className="block px-4 py-3 border-b text-sm">Contacto</Link>
          {user ? (
            <button onClick={() => { signOut(); setOpen(false); }} className="block w-full text-left px-4 py-3 text-sm text-destructive">Sair</button>
          ) : (
            <Link to="/conta" onClick={() => setOpen(false)} className="block px-4 py-3 text-sm font-semibold text-primary">Entrar / Registar</Link>
          )}
        </div>
      )}
    </header>
  );
}
