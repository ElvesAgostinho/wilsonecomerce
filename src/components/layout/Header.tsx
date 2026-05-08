import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingCart, User, Search, Menu, X, LogOut, Phone, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/store/cart";
import { useProductSearch } from "@/hooks/useProducts";
import { useAuth } from "@/hooks/useAuth";
import { formatKz } from "@/lib/format";
import { Logo3ADM } from "@/components/Logo3ADM";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";

const NAV = [
  { label: "INÍCIO", to: "/" },
  { label: "PRODUTOS", to: "/produtos" },
  { label: "SERVIÇOS", to: "/servicos" },
  { label: "BLOG", to: "/blog" },
  { label: "SOBRE NÓS", to: "/sobre" },
  { label: "CONTACTOS", to: "/contacto" },
];

export function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: searchResults = [] } = useProductSearch(searchQ);
  const { user, profile, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
    setOpen(false);
  };

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <header className="sticky top-0 z-50" style={{ WebkitTransform: "translateZ(0)", transform: "translateZ(0)" }}>

      {/* ── TOP MICRO BAR — contactos ── */}
      <div className="hidden md:block text-white text-[11px] py-1.5" style={{ background: NAVY }}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+244950612310" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Phone className="w-3 h-3" /> (+244) 950 612 310
            </a>
            <a href="mailto:comercial@3adm.co.ao" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Mail className="w-3 h-3" /> comercial@3adm.co.ao
            </a>
          </div>
          <span className="opacity-60">08:00 – 17:00 · Seg – Sáb</span>
        </div>
      </div>

      {/* ── MAIN BAR — SISTEC style, ~80px ── */}
      <div className="bg-white" style={{ boxShadow: "0 2px 12px rgba(26,31,110,0.10)", borderBottom: "2px solid #EDE9F8" }}>
        <div className="container mx-auto px-6">
          <div className="flex items-center h-[80px] gap-6">

            {/* Logo */}
            <Logo3ADM size="md" />

            {/* Diagonal separator — SISTEC style */}
            <div className="hidden lg:block w-px self-stretch my-3 mx-2 opacity-20" style={{ background: NAVY }} />

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-stretch h-full flex-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center px-5 h-full text-[13px] font-medium tracking-wide whitespace-nowrap transition-all relative"
                  style={{ color: "#444" }}
                  activeProps={{
                    style: {
                      color: "white",
                      background: `linear-gradient(135deg, ${NAVY}, ${P})`,
                      fontWeight: 600,
                    }
                  }}
                  inactiveProps={{
                    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
                      (e.currentTarget as HTMLElement).style.color = P;
                    },
                    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
                      (e.currentTarget as HTMLElement).style.color = "#444";
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-1 ml-auto lg:ml-0">

              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2.5 hover:bg-purple-50 rounded-xl transition-colors"
                  style={{ color: P }}
                >
                  <Search className="w-5 h-5" />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white border rounded-2xl shadow-elevated z-50 overflow-hidden"
                    style={{ borderColor: "#EDE9F8" }}>
                    <div className="flex items-center gap-2 p-3 border-b" style={{ borderColor: "#EDE9F8" }}>
                      <Search className="w-4 h-4 text-gray-300" />
                      <input
                        autoFocus
                        value={searchQ}
                        onChange={(e) => { setSearchQ(e.target.value); setShowResults(true); }}
                        placeholder="Pesquisar produtos..."
                        className="flex-1 text-sm outline-none"
                      />
                    </div>
                    {showResults && searchQ.length >= 2 && (
                      searchResults.length === 0
                        ? <div className="p-4 text-sm text-gray-400 text-center">Sem resultados</div>
                        : searchResults.slice(0, 5).map((p: any) => (
                          <Link key={p.id} to="/produto/$id" params={{ id: p.id }}
                            onClick={() => { setSearchOpen(false); setSearchQ(""); setShowResults(false); }}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-purple-50 border-b last:border-0">
                            {p.main_image && <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded-lg" />}
                            <div>
                              <div className="text-sm font-semibold line-clamp-1">{p.name}</div>
                              <div className="text-xs font-black" style={{ color: P }}>{formatKz(p.price)}</div>
                            </div>
                          </Link>
                        ))
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link to="/carrinho"
                className="relative p-2.5 hover:bg-purple-50 rounded-xl transition-colors"
                style={{ color: P }}
              >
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
                <div className="hidden sm:flex items-center gap-1 ml-1">
                  {isAdmin && (
                    <Link to="/admin"
                      className="text-xs font-black px-3 py-1.5 rounded-lg"
                      style={{ background: GOLD, color: "#0F0B1E" }}>
                      Admin
                    </Link>
                  )}
                  <Link to="/conta"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold hover:bg-purple-50 rounded-xl"
                    style={{ color: P }}>
                    <User className="w-4 h-4" />
                    <span className="hidden xl:block">{profile?.full_name?.split(" ")[0]}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 hover:bg-red-50 rounded-xl text-gray-300 hover:text-red-500 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link to="/conta"
                  className="hidden sm:flex text-sm font-black px-5 py-2 rounded-xl text-white hover:opacity-90 transition-all ml-1"
                  style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                  Entrar
                </Link>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2.5 hover:bg-purple-50 rounded-xl ml-1"
                style={{ color: P }}>
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t shadow-lg" style={{ borderColor: "#EDE9F8" }}>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
              className="block px-5 py-3.5 border-b text-sm font-black hover:bg-purple-50 transition-colors"
              style={{ borderColor: "#F0EDF8", color: NAVY }}>
              {item.label}
            </Link>
          ))}
          <Link to="/carrinho" onClick={() => setOpen(false)}
            className="block px-5 py-3.5 border-b text-sm font-black hover:bg-purple-50"
            style={{ borderColor: "#F0EDF8", color: P }}>
            🛒 CARRINHO {count > 0 && `(${count})`}
          </Link>
          <div className="px-5 py-3 text-xs text-gray-400 border-b" style={{ borderColor: "#F0EDF8" }}>
            📞 (+244) 950 612 310 · ✉️ comercial@3adm.co.ao
          </div>
          {user
            ? <button onClick={handleLogout}
              className="block w-full text-left px-5 py-3.5 text-sm font-bold text-red-500">Sair</button>
            : <Link to="/conta" onClick={() => setOpen(false)}
              className="block px-5 py-3.5 text-sm font-black" style={{ color: P }}>
              Entrar / Registar
            </Link>
          }
        </div>
      )}
    </header>
  );
}
