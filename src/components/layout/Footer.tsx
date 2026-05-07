import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useCategories } from "@/hooks/useProducts";

const PURPLE = "#3D3A8C";
const YELLOW = "#F5C400";

export function Footer() {
  const { data: categories = [] } = useCategories();

  return (
    <footer>
      {/* Wave top */}
      <div style={{ background: PURPLE, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full" style={{ display: "block", transform: "rotate(180deg)", height: "48px" }}>
          <path d="M0 48h1440V24C1200 0 960 48 720 24 480 0 240 48 0 24z" fill="white" />
        </svg>
      </div>

      <div style={{ background: PURPLE }}>
        <div className="container mx-auto px-4 pt-4 pb-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded bg-white flex items-center justify-center">
                <span className="font-black text-lg" style={{ color: PURPLE }}>W</span>
              </div>
              <div className="leading-tight">
                <div className="font-black text-white text-lg">WILSON</div>
                <div className="text-[9px] tracking-widest text-white/50 uppercase">Sistemas & Tecnologia</div>
              </div>
            </div>
            <p className="text-sm text-white/60 mb-5 leading-relaxed">
              A referência número 1 em equipamentos de TI, Redes e Infraestrutura em Angola. Marcas oficiais, suporte técnico e entrega em todo o país.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Linkedin, Youtube, MessageCircle].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.1)", color: "white" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = YELLOW, e.currentTarget.style.color = "#1A1A2E")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)", e.currentTarget.style.color = "white")}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-4" style={{ color: YELLOW }}>Empresa</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: YELLOW }} />
            <ul className="space-y-2.5 text-sm text-white/60">
              {[
                { l: "Sobre nós", to: "/contacto" },
                { l: "Áreas de negócio", to: "/b2b" },
                { l: "Blog técnico", to: "/blog" },
                { l: "Parcerias B2B", to: "/b2b" },
                { l: "Marcas parceiras", to: "/marcas" },
                { l: "Programa de revendedores", to: "/b2b" },
              ].map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="hover:text-white transition-colors flex items-center gap-2">
                    <span style={{ color: YELLOW }}>›</span> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-4" style={{ color: YELLOW }}>Categorias</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: YELLOW }} />
            <ul className="space-y-2.5 text-sm text-white/60">
              {categories.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <Link to="/produtos" className="hover:text-white transition-colors flex items-center gap-2">
                    <span style={{ color: YELLOW }}>›</span> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-4" style={{ color: YELLOW }}>Contacto</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: YELLOW }} />
            <ul className="space-y-3 text-sm text-white/60">
              {[
                { Icon: MapPin, t: "Talatona, Luanda, Angola" },
                { Icon: Phone, t: "+244 222 000 000" },
                { Icon: Phone, t: "+244 923 000 000" },
                { Icon: MessageCircle, t: "WhatsApp 24/7" },
                { Icon: Mail, t: "geral@wilsonecommerce.ao" },
                { Icon: Clock, t: "Seg–Sáb · 8h às 18h" },
              ].map(({ Icon, t }, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Icon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: YELLOW }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
            <div className="flex items-center gap-2">
              <span className="inline-block w-5 h-3.5 rounded-sm overflow-hidden" style={{ background: "linear-gradient(to bottom, #cc092f 50%, #000 50%)" }} />
              © 2025 Wilson Ecommerce · Feito em Angola 🇦🇴
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {["Cisco Partner", "Ubiquiti Authorized", "Dell Reseller", "HP Business", "Hikvision Dealer"].map((s) => (
                <span key={s} className="px-2.5 py-1 rounded text-[11px]" style={{ background: "rgba(245,196,0,0.15)", color: YELLOW }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
