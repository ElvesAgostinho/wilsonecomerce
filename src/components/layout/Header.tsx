import { Link } from "@tanstack/react-router";
import { Phone, ShoppingCart, User, Search, Menu, X, LogOut, Clock, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/store/cart";
import { useCategories, useProductSearch } from "@/hooks/useProducts";
import { useAuth } from "@/hooks/useAuth";
import { formatKz } from "@/lib/format";

// 3ADM brand colors
const PURPLE = "#6B21A8";
const PURPLE_DARK = "#4A1080";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";

/* 3ADM Logo Component */
function Logo3ADM({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const s = size === "sm" ? 32 : size === "lg" ? 48 : 38;
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0">
      {/* Bag icon — 3ADM brand */}
      <div style={{ width: s, height: s, flexShrink: 0 }}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="bag-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B35C9" />
              <stop offset="100%" stopColor="#4A1080" />
            </linearGradient>
          </defs>
          {/* Bag body */}
          <rect x="10" y="35" width="70" height="55" rx="10" fill="url(#bag-grad)" />
          {/* Bag handle */}
          <path d="M30 35 Q30 15 50 15 Q70 15 70 35" stroke="url(#bag-grad)" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Hex pattern dots */}
          <circle cx="38" cy="58" r="4" fill="rgba(255,255,255,0.35)" />
          <circle cx="52" cy="52" r="4" fill="rgba(255,255,255,0.25)" />
          <circle cx="52" cy="66" r="4" fill="rgba(255,255,255,0.25)" />
          <circle cx="66" cy="58" r="4" fill="rgba(255,255,255,0.35)" />
          <circle cx="38" cy="72" r="3" fill="rgba(255,255,255,0.2)" />
          <circle cx="66" cy="72" r="3" fill="rgba(255,255,255,0.2)" />
          {/* Cursor arrow */}
          <path d="M15 75 L15 90 L22 85 L27 95 L31 93 L26 83 L35 83 Z" fill="white" opacity="0.9" transform="rotate(-10 25 82)" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="flex items-baseline gap-0.5">
          <span className="text-2xl font-black tracking-tight" style={{ color: NAVY }}>3</span>
          <span className="text-2xl font-black tracking-tight" style={{ color: PURPLE }}>ADM</span>
        </div>
        <div className="text-[9px] font-bold tracking-widest uppercase" style={{ color: "#6D6284" }}>
          Comércio e Prestação de Serviços
        </div>
      </div>
    </Link>
  );
}

export { Logo3ADM };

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

  const NAV = [
    { label: "INÍCIO", to: "/" },
    { label: "PRODUTOS", to: "/produtos" },
    { label: "SERVIÇOS", to: "/servicos" },
    { label: "SOBRE", to: "/sobre" },
    { label: "CONTACTOS", to: "/contacto" },
  ];

  return (
    <header className="sticky top-0 z-50" style={{ boxShadow: "0 2px 12px rgba(107,33,168,0.10)" }}>
      {/* TOP BAR */}
      <div style={{ background: NAVY }} className="text-white text-xs py-2 px-4">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+244950612310" className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Phone className="w-3 h-3" /> (+244) 950 612 310
            </a>
            <a href="mailto:comercial@3adm.co.ao" className="hidden sm:flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Mail className="w-3 h-3" /> comercial@3adm.co.ao
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 opacity-70">
              <Clock className="w-3 h-3" /> 08:00 – 17:00
            </span>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="bg-white border-b" style={{ borderColor: "#E5E0F0" }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16 gap-4">
            <Logo3ADM />

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-stretch h-full ml-4">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center px-4 h-full text-sm font-black tracking-wide text-gray-500 hover:text-[#6B21A8] border-b-[3px] border-transparent hover:border-[#F5C400] transition-all"
                  activeProps={{ style: { color: PURPLE, borderBottomColor: GOLD, borderBottomWidth: "3px" } }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 ml-auto">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                  style={{ color: PURPLE }}>
                  <Search className="w-5 h-5" />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white border rounded-xl shadow-elevated z-50 overflow-hidden"
                    style={{ borderColor: "#E5E0F0" }}>
                    <div className="flex items-center gap-2 p-3 border-b" style={{ borderColor: "#E5E0F0" }}>
                      <Search className="w-4 h-4 text-gray-400" />
                      <input autoFocus value={searchQ}
                        onChange={(e) => { setSearchQ(e.target.value); setShowResults(true); }}
                        placeholder="Pesquisar produtos..."
                        className="flex-1 text-sm outline-none" />
                    </div>
                    {showResults && searchQ.length >= 2 && (
                      <div>
                        {searchResults.length === 0
                          ? <div className="p-4 text-sm text-gray-400 text-center">Sem resultados</div>
                          : searchResults.slice(0, 5).map((p: any) => (
                            <Link key={p.id} to="/produto/$id" params={{ id: p.id }}
                              onClick={() => { setSearchOpen(false); setSearchQ(""); setShowResults(false); }}
                              className="flex items-center gap-3 px-3 py-2.5 hover:bg-purple-50 border-b last:border-0">
                              {p.main_image && <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded" />}
                              <div>
                                <div className="text-sm font-semibold line-clamp-1">{p.name}</div>
                                <div className="text-xs font-bold" style={{ color: PURPLE }}>{formatKz(p.price)}</div>
                              </div>
                            </Link>
                          ))
                        }
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link to="/carrinho" className="relative p-2 hover:bg-purple-50 rounded-lg transition-colors" style={{ color: PURPLE }}>
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 text-[10px] font-black rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
                    style={{ background: GOLD, color: "#0F0B1E" }}>
                    {count}
                  </span>
                )}
              </Link>

              {/* Auth */}
              {user ? (
                <div className="hidden sm:flex items-center gap-1">
                  {isAdmin && (
                    <Link to="/admin" className="text-xs font-black px-3 py-1.5 rounded"
                      style={{ background: GOLD, color: "#0F0B1E" }}>Admin</Link>
                  )}
                  <Link to="/conta" className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold hover:bg-purple-50 rounded-lg" style={{ color: PURPLE }}>
                    <User className="w-4 h-4" />
                    <span className="hidden xl:block">{profile?.full_name?.split(" ")[0]}</span>
                  </Link>
                  <button onClick={() => signOut()} className="p-2 hover:bg-purple-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link to="/conta" className="hidden sm:flex text-sm font-black px-4 py-2 rounded text-white transition-all hover:opacity-90"
                  style={{ background: PURPLE }}>
                  Entrar
                </Link>
              )}

              <button onClick={() => setOpen(!open)} className="lg:hidden p-2 hover:bg-purple-50 rounded-lg" style={{ color: PURPLE }}>
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category strip */}
      <div className="hidden lg:block" style={{ background: PURPLE }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center overflow-x-auto scrollbar-hide">
            <span className="text-white/50 text-xs font-bold px-3 py-2.5 uppercase tracking-widest shrink-0">Categorias:</span>
            {categories.slice(0, 9).map((c) => (
              <Link key={c.slug} to="/produtos"
                className="px-3 py-2.5 text-xs font-bold text-white/75 hover:text-white hover:bg-white/10 whitespace-nowrap transition-colors">
                {c.name}
              </Link>
            ))}
            <Link to="/servicos" className="px-3 py-2.5 text-xs font-bold whitespace-nowrap transition-colors ml-auto"
              style={{ color: GOLD }}>
              SERVIÇOS →
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t" style={{ borderColor: "#E5E0F0" }}>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
              className="block px-5 py-3.5 border-b text-sm font-black hover:bg-purple-50 transition-colors"
              style={{ borderColor: "#E5E0F0", color: PURPLE }}>
              {item.label}
            </Link>
          ))}
          <Link to="/carrinho" onClick={() => setOpen(false)}
            className="block px-5 py-3.5 border-b text-sm font-black hover:bg-purple-50"
            style={{ borderColor: "#E5E0F0", color: PURPLE }}>
            CARRINHO {count > 0 && `(${count})`}
          </Link>
          {user
            ? <button onClick={() => { signOut(); setOpen(false); }} className="block w-full text-left px-5 py-3.5 text-sm font-bold text-red-500">Sair</button>
            : <Link to="/conta" onClick={() => setOpen(false)} className="block px-5 py-3.5 text-sm font-black" style={{ color: PURPLE }}>Entrar / Registar</Link>
          }
        </div>
      )}
    </header>
  );
}
