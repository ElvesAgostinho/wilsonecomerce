import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useCategories } from "@/hooks/useProducts";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";

export function Footer() {
  const { data: categories = [] } = useCategories();
  return (
    <footer>
      <div style={{ background: P, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full" style={{ display: "block", transform: "rotate(180deg)", height: "48px" }}>
          <path d="M0 48h1440V24C1200 0 960 48 720 24 480 0 240 48 0 24z" fill="white" />
        </svg>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
        <div className="container mx-auto px-4 pt-4 pb-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center border border-white/20">
                <span className="font-black text-lg text-white">3A</span>
              </div>
              <div>
                <div className="font-black text-white text-lg leading-tight">3ADM</div>
                <div className="text-[9px] tracking-widest text-white/40 uppercase">Comércio e Prestação de Serviços</div>
              </div>
            </div>
            <p className="text-sm text-white/55 mb-5 leading-relaxed">
              Impulsionando o sucesso tecnológico das empresas angolanas com produtos originais e serviços especializados.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Linkedin, Youtube, MessageCircle].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = GOLD; (e.currentTarget as HTMLElement).style.color = "#0F0B1E"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.color = "white"; }}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Páginas</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-2.5 text-sm text-white/55">
              {[
                { l: "Início", to: "/" },
                { l: "Produtos", to: "/produtos" },
                { l: "Serviços", to: "/servicos" },
                { l: "Sobre nós", to: "/sobre" },
                { l: "Blog Técnico", to: "/blog" },
                { l: "Contactos", to: "/contacto" },
                { l: "Carrinho", to: "/carrinho" },
              ].map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="hover:text-white transition-colors flex items-center gap-2">
                    <span style={{ color: GOLD }}>›</span> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Produtos</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-2.5 text-sm text-white/55">
              {categories.slice(0, 7).map(c => (
                <li key={c.slug}>
                  <Link to="/produtos" className="hover:text-white transition-colors flex items-center gap-2">
                    <span style={{ color: GOLD }}>›</span> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Contacto</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-3 text-sm text-white/55">
              {[
                { Icon: MapPin, t: "Centralidade do Sequele, Bloco 6" },
                { Icon: Phone, t: "(+244) 950 612 310" },
                { Icon: Mail, t: "comercial@3adm.co.ao" },
                { Icon: Clock, t: "08:00 – 17:00 · Seg a Sáb" },
                { Icon: MessageCircle, t: "WhatsApp disponível" },
              ].map(({ Icon, t }, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Icon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/35">
            <div className="flex items-center gap-2">
              🇦🇴 © 2025 3ADM · Comércio e Prestação de Serviços · Luanda, Angola
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {["Cisco Partner", "Ubiquiti Authorized", "Dell Reseller", "HP Business"].map(s => (
                <span key={s} className="px-2.5 py-1 rounded text-[11px]" style={{ background: "rgba(245,196,0,0.12)", color: GOLD }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
