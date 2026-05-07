import { Link } from "@tanstack/react-router";
import { Phone, ShoppingCart, User, Search, Menu, X, ChevronDown, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/store/cart";
import { useCategories, useProductSearch } from "@/hooks/useProducts";
import { useAuth } from "@/hooks/useAuth";
import { formatKz } from "@/lib/format";

export function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: categories = [] } = useCategories();
  const { data: searchResults = [] } = useProductSearch(searchQ);
  const { user, profile, isAdmin, signOut } = useAuth();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 shadow-card">
      {/* TOP BAR — dark purple, phone numbers */}
      <div style={{ background: "#1A1A2E" }} className="text-white text-xs py-2 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="tel:+244222000000" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Phone className="w-3.5 h-3.5" /> +244 222 000 000
            </a>
            <a href="tel:+244923000000" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors hidden sm:flex">
              <Phone className="w-3.5 h-3.5" /> +244 923 000 000
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/conta" className="hover:text-yellow-400 transition-colors">Loja Online 🛒</Link>
            <a href="#" className="hover:text-yellow-400 transition-colors hidden md:block">Suporte</a>
          </div>
        </div>
      </div>

      {/* MAIN HEADER — white with logo + diagonal nav */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16 gap-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0 mr-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #3D3A8C, #5450B8)" }}>
                  <span className="text-white font-black text-lg">W</span>
                </div>
                <div className="leading-tight">
                  <div className="font-black text-lg" style={{ color: "#3D3A8C" }}>WILSON</div>
                  <div className="text-[9px] font-semibold tracking-widest uppercase text-gray-500">Sistemas & Tecnologia</div>
                </div>
              </div>
            </Link>

            {/* Desktop Nav — SISTEC style with diagonal active indicator */}
            <nav className="hidden lg:flex items-stretch h-full">
              {[
                { label: "INÍCIO", to: "/" },
                { label: "PRODUTOS", to: "/produtos" },
                { label: "EMPRESAS / B2B", to: "/b2b" },
                { label: "MARCAS", to: "/marcas" },
                { label: "BLOG", to: "/blog" },
                { label: "CONTACTOS", to: "/contacto" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center px-4 h-full text-sm font-bold tracking-wide text-gray-600 hover:text-[#3D3A8C] border-b-[3px] border-transparent hover:border-[#F5C400] transition-colors"
                  activeProps={{ className: "text-[#3D3A8C] border-b-[3px] border-[#F5C400]" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" style={{ color: "#3D3A8C" }}>
                  <Search className="w-5 h-5" />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white border rounded-xl shadow-elevated z-50 overflow-hidden">
                    <div className="flex items-center gap-2 p-3 border-b">
                      <Search className="w-4 h-4 text-gray-400 shrink-0" />
                      <input
                        autoFocus
                        value={searchQ}
                        onChange={(e) => { setSearchQ(e.target.value); setShowResults(true); }}
                        placeholder="Pesquisar produtos..."
                        className="flex-1 text-sm outline-none"
                      />
                    </div>
                    {showResults && searchQ.length >= 2 && (
                      <div>
                        {searchResults.length === 0 ? (
                          <div className="p-4 text-sm text-gray-500 text-center">Sem resultados para "{searchQ}"</div>
                        ) : (
                          searchResults.slice(0, 5).map((p: any) => (
                            <Link key={p.id} to="/produto/$id" params={{ id: p.id }}
                              onClick={() => { setSearchOpen(false); setShowResults(false); setSearchQ(""); }}
                              className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 border-b last:border-0">
                              {p.main_image && <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded" />}
                              <div>
                                <div className="text-sm font-medium line-clamp-1">{p.name}</div>
                                <div className="text-xs font-bold" style={{ color: "#3D3A8C" }}>{formatKz(p.price)}</div>
                              </div>
                            </Link>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link to="/carrinho" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors" style={{ color: "#3D3A8C" }}>
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 text-white"
                    style={{ background: "#F5C400", color: "#1A1A2E" }}>
                    {count}
                  </span>
                )}
              </Link>

              {/* User */}
              {user ? (
                <div className="hidden sm:flex items-center gap-1">
                  {isAdmin && (
                    <Link to="/admin" className="text-xs font-bold px-3 py-1.5 rounded text-white" style={{ background: "#F5C400", color: "#1A1A2E" }}>
                      Admin
                    </Link>
                  )}
                  <Link to="/conta" className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold hover:bg-gray-100 rounded-lg" style={{ color: "#3D3A8C" }}>
                    <User className="w-4 h-4" />
                    <span className="hidden xl:block">{profile?.full_name?.split(" ")[0]}</span>
                  </Link>
                  <button onClick={() => signOut()} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link to="/conta" className="text-sm font-bold px-4 py-2 rounded transition-all text-white"
                    style={{ background: "#3D3A8C" }}>
                    Entrar
                  </Link>
                </div>
              )}

              {/* Mobile menu toggle */}
              <button onClick={() => setOpen(!open)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg" style={{ color: "#3D3A8C" }}>
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* NAV BAR — purple SISTEC style */}
      <div className="hidden lg:block" style={{ background: "#3D3A8C" }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-1 py-0">
              <span className="text-white/60 text-xs font-semibold px-3 py-2 uppercase tracking-wider">Categorias:</span>
              {categories.slice(0, 9).map((c) => (
                <Link
                  key={c.slug}
                  to="/produtos"
                  className="px-3 py-2.5 text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 whitespace-nowrap transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t shadow-elevated">
          <div className="container mx-auto">
            {[
              { label: "Início", to: "/" },
              { label: "Produtos", to: "/produtos" },
              { label: "Empresas / B2B", to: "/b2b" },
              { label: "Marcas", to: "/marcas" },
              { label: "Blog", to: "/blog" },
              { label: "Contactos", to: "/contacto" },
            ].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
                className="block px-4 py-3.5 border-b text-sm font-bold hover:bg-gray-50 transition-colors"
                style={{ color: "#3D3A8C" }}>
                {item.label}
              </Link>
            ))}
            {user ? (
              <button onClick={() => { signOut(); setOpen(false); }} className="block w-full text-left px-4 py-3.5 text-sm font-semibold text-red-500">
                Sair da conta
              </button>
            ) : (
              <Link to="/conta" onClick={() => setOpen(false)} className="block px-4 py-3.5 text-sm font-bold" style={{ color: "#3D3A8C" }}>
                Entrar / Registar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
