import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useCategories } from "@/hooks/useProducts";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";

const EMPRESA_LINKS = [
  { l: "Sobre nós", to: "/sobre" },
  { l: "Blog técnico", to: "/blog" },
  { l: "Parcerias B2B", to: "/b2b" },
  { l: "Contactos", to: "/contacto" },
];

const PARTNERS = ["HP Partner", "Microsoft", "pfSense", "Sophos", "Zimbra", "OpenStack"];

export function Footer() {
  const { data: categories = [] } = useCategories();

  return (
    <footer>
      {/* Wave top */}
      <div style={{ background: P, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full"
          style={{ display: "block", transform: "rotate(180deg)", height: "48px" }}>
          <path d="M0 48h1440V24C1200 0 960 48 720 24 480 0 240 48 0 24z" fill="white" />
        </svg>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #2D2890 100%)` }}>
        <div className="container mx-auto px-4 pt-6 pb-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Col 1: Brand ── */}
          <div>
            {/* Real logo */}
            <div className="mb-4">
              <img
                src="/assets/logo-3adm.png"
                alt="3ADM"
                style={{ height: 44, width: "auto", filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p className="text-sm text-white/55 mb-5 leading-relaxed">
              Impulsionando o sucesso tecnológico das empresas angolanas com produtos originais e serviços especializados. Fundada em 2018 — Luanda, Angola.
            </p>
            <div className="flex gap-2 flex-wrap">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/company/3adm-lda/?originalSubdomain=ao" },
                { Icon: Facebook, href: "https://www.facebook.com/3admcps/" },
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
                { Icon: MessageCircle, href: "https://wa.me/244950612310" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.10)" }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = GOLD;
                    (e.currentTarget as HTMLElement).style.color = "#0F0B1E";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.10)";
                    (e.currentTarget as HTMLElement).style.color = "white";
                  }}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2: Empresa ── */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Empresa</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-2.5 text-sm text-white/55">
              {EMPRESA_LINKS.map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="hover:text-white transition-colors flex items-center gap-2">
                    <span style={{ color: GOLD }}>›</span> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Categorias de Produto ── */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Produtos</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-2.5 text-sm text-white/55">
              {categories.length > 0
                ? categories.slice(0, 7).map(c => (
                  <li key={c.slug}>
                    <Link to="/produtos" className="hover:text-white transition-colors flex items-center gap-2">
                      <span style={{ color: GOLD }}>›</span> {c.name}
                    </Link>
                  </li>
                ))
                : ["Redes & Switches", "Wi-Fi & Access Points", "Servidores & Storage",
                  "CCTV & Segurança", "Cabos & Conectores", "Computadores & Laptops"].map(c => (
                  <li key={c}>
                    <Link to="/produtos" className="hover:text-white transition-colors flex items-center gap-2">
                      <span style={{ color: GOLD }}>›</span> {c}
                    </Link>
                  </li>
                ))
              }
            </ul>
          </div>

          {/* ── Col 4: Contacto ── */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-4" style={{ color: GOLD }}>Contacto</h4>
            <div className="w-8 h-0.5 mb-4" style={{ background: GOLD }} />
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} />
                <span>Centralidade do Sequele, Bloco 6, Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" style={{ color: GOLD }} />
                <a href="tel:+244950612310" className="hover:text-white transition-colors">
                  (+244) 950 612 310
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 shrink-0" style={{ color: GOLD }} />
                <a href="https://wa.me/244950612310" target="_blank" rel="noreferrer"
                  className="hover:text-white transition-colors">
                  WhatsApp disponível
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" style={{ color: GOLD }} />
                <a href="mailto:comercial@3adm.co.ao" className="hover:text-white transition-colors">
                  comercial@3adm.co.ao
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" style={{ color: GOLD }} />
                <span>08:00 – 17:00 · Seg a Sáb</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/35">
            <div>
              🇦🇴 © 2025 <span className="text-white/60 font-bold">3ADM</span> · Comércio e Prestação de Serviços · Luanda, Angola
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {PARTNERS.map(s => (
                <span key={s} className="px-2.5 py-1 rounded text-[11px]"
                  style={{ background: "rgba(245,196,0,0.12)", color: GOLD }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
