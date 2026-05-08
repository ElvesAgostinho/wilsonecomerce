import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MessageCircle, Shield, Server, Wifi,
  Camera, Code2, Cloud, CheckCircle2, Phone, Mail, MapPin, Clock, Calendar,
} from "lucide-react";
import { whatsappLink } from "@/lib/format";
import { ProductCarousel } from "@/components/ProductCarousel";
import { useNewProducts, useBlogPosts } from "@/hooks/useProducts";
import { useQuery } from "@tanstack/react-query";
import { getHighlights } from "@/services/content";

export const Route = createFileRoute("/")({ component: HomePage });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

/* ── Data ─────────────────────────────────────────── */
const SERVICES = [
  {
    Icon: Server,
    title: "Infraestrutura de TI",
    desc: "Servidores Windows & Linux, storage e soluções de virtualização para a sua empresa.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Shield,
    title: "Segurança da Informação",
    desc: "Firewalls pfSense & Sophos, VPNs, protecção de endpoints e auditoria de segurança.",
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Camera,
    title: "Videovigilância CCTV",
    desc: "Sistemas profissionais de câmeras IP, gravação 24/7 e monitorização remota.",
    img: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Wifi,
    title: "Redes & Wi-Fi",
    desc: "Switches geridos, access points de alta densidade e cobertura para escritórios.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Cloud,
    title: "Nuvem Privada",
    desc: "OpenStack, OwnCloud e soluções de cloud privada — dados sob o seu controlo.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Code2,
    title: "Desenvolvimento de Software",
    desc: "Sistemas de gestão, web design e soluções personalizadas com Dolibarr & Zimbra.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
  },
];

const PARTNERS = [
  "HP", "Microsoft", "OwnCloud", "pfSense",
  "Zimbra", "Dolibarr", "Sophos", "OpenStack",
  "Untangle", "XigmaNAS", "FreeNAS",
];

const STATS = [
  { n: "7+", l: "Anos de Experiência" },
  { n: "11", l: "Parceiros Tecnológicos" },
  { n: "7", l: "Áreas de Especialidade" },
  { n: "100%", l: "Foco no Cliente" },
];



/* ══════════════════════════════════════════════════ */
function HomePage() {
  const { data: newProducts = [], isLoading } = useNewProducts();
  const { data: highlights = [] } = useQuery({ queryKey: ["highlights",3], queryFn: () => getHighlights(3) });
  const { data: blogPosts = [] } = useBlogPosts(3);

  return (
    <div>
      {/* ═══ 1. HERO — Premium two-column ═══ */}
      <section
        className="relative"
        style={{
          minHeight: "82vh",
          background: `linear-gradient(125deg, ${NAVY} 0%, #23086B 45%, #2D0E7A 100%)`,
          overflow: "hidden",
        }}
      >
        {/* Subtle circuit pattern overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.05 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex2" width="70" height="60" patternUnits="userSpaceOnUse">
                <polygon points="35,3 65,18 65,42 35,57 5,42 5,18"
                  fill="none" stroke="white" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex2)" />
          </svg>
        </div>

        {/* Gold glow top-left */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(245,196,0,0.08) 0%, transparent 65%)" }} />

        <div className="relative z-10 h-full" style={{ paddingLeft: "max(1.5rem, calc((100vw - 1280px) / 2 + 1.5rem))", paddingRight: 0 }}>
          <div className="grid lg:grid-cols-2 gap-0 items-stretch" style={{ minHeight: "82vh" }}>

            {/* ── LEFT: Text content ── */}
            <div className="py-14 pr-0 lg:pr-10">
              <h1 className="font-black text-white uppercase leading-tight mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
                Impulsionando o
                <span className="block" style={{ color: GOLD }}>Sucesso</span>
                Tecnológico
              </h1>

              <div className="mb-5" style={{ width: 55, height: 4, background: GOLD }} />

              <p className="text-white/65 leading-relaxed mb-8 max-w-xs" style={{ fontSize: "0.95rem" }}>
                Comércio e prestação de serviços especializados em TI.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/servicos"
                  className="inline-flex items-center gap-2 px-7 py-3 font-black text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                  style={{ background: GOLD, color: DARK }}>
                  SABER MAIS <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/cotacao"
                  className="inline-flex items-center gap-2 px-7 py-3 font-black text-sm uppercase tracking-wider border-2 text-white hover:bg-white/10 transition-all"
                  style={{ borderColor: "rgba(255,255,255,0.4)" }}>
                  SOLICITAR COTAÇÃO
                </Link>
              </div>
            </div>

            {/* ── RIGHT: Hero image — toca borda direita, topo e baixo ── */}
            <div className="relative hidden lg:block self-stretch">
              <div className="absolute inset-0 overflow-hidden" style={{ right: "-9999px" }}>
                {/* Fade esquerda */}
                <div className="absolute inset-0 z-10 pointer-events-none"
                  style={{ background: "linear-gradient(to right, #23086B 0%, rgba(35,8,107,0.45) 18%, transparent 45%)" }} />
                {/* Fade baixo (acima do wave) */}
                <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
                  style={{ height: 80, background: "linear-gradient(to top, #23086B 0%, transparent 100%)" }} />
                <img
                  src="/assets/hero-3adm.png"
                  alt="3ADM — Cidade de Luanda com infraestrutura tecnológica"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  style={{ opacity: 0.95 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" fill="white"
            style={{ display: "block", height: 60 }}>
            <path d="M0 60V30C240 0 480 60 720 30 960 0 1200 60 1440 30V60z" />
          </svg>
        </div>
      </section>

      {/* ═══ 2. STATS BAR ═══ */}
      <section className="bg-white py-8 border-b" style={{ borderColor: "#EDE9F8" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(s => (
              <div key={s.l} className="group">
                <div className="text-3xl md:text-4xl font-black mb-1 group-hover:scale-110 transition-transform inline-block"
                  style={{ color: P }}>{s.n}</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. PRODUTOS EM DESTAQUE — Carousel ═══ */}
      {(newProducts.length > 0 || isLoading) && (
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>
                  NOVIDADES
                </div>
                <div className="w-12 h-1 mb-3" style={{ background: GOLD }} />
                <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>
                  PRODUTOS EM DESTAQUE
                </h2>
              </div>
              <Link to="/produtos"
                className="hidden md:inline-flex items-center gap-2 text-sm font-black hover:underline"
                style={{ color: P }}>
                VER TODOS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ProductCarousel products={newProducts} isLoading={isLoading} />
          </div>
        </section>
      )}

      {/* ═══ 4. SERVIÇOS SISTEC-style (alternating) ═══ */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>
              ÁREAS DE NEGÓCIO
            </div>
            <div className="w-14 h-1 mx-auto mb-5" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>O QUE FAZEMOS</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Soluções tecnológicas integradas para empresas de todos os sectores em Angola.
            </p>
          </div>

          <div className="space-y-16">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.title}
                className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "" : ""}`}
              >
                {/* Image — alternating order */}
                <div className={`relative group ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="rounded-3xl overflow-hidden shadow-elevated" style={{ height: 300 }}>
                    <img
                      src={svc.img}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 opacity-20 rounded-3xl"
                      style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} />
                  </div>
                  {/* Icon badge */}
                  <div className="absolute -bottom-4 -right-3 w-14 h-14 rounded-2xl flex items-center justify-center shadow-elevated"
                    style={{ background: GOLD }}>
                    <svc.Icon className="w-7 h-7" style={{ color: DARK }} />
                  </div>
                </div>

                {/* Text */}
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>
                    3ADM · {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="w-10 h-1 mb-4" style={{ background: GOLD }} />
                  <h3 className="text-2xl font-black uppercase leading-tight mb-4" style={{ color: DARK }}>
                    {svc.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{svc.desc}</p>
                  <a
                    href={whatsappLink(`Olá 3ADM! Tenho interesse em ${svc.title}.`)}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
                    style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}>
                    SABER MAIS <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. SOBRE NÓS STRIP ═══ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>
                SOBRE NÓS
              </div>
              <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
              <h2 className="text-3xl font-black uppercase leading-tight mb-5" style={{ color: DARK }}>
                TECNOLOGIA COM <span style={{ color: P }}>EXPERIÊNCIA E INOVAÇÃO</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Fundada em <strong>junho de 2018</strong>, a 3ADM tem como objetivo principal a
                comercialização e a prestação de serviços especializados em tecnologia de informação.
                Contamos com uma equipa técnica altamente qualificada.
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {[
                  "Infraestrutura de TI", "Segurança da Informação",
                  "Videovigilância CCTV", "Servidores Win & Linux",
                  "Desenvolvimento SW", "Nuvem Privada",
                ].map(e => (
                  <div key={e} className="flex items-center gap-2 text-sm font-semibold" style={{ color: DARK }}>
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: P }} />
                    {e}
                  </div>
                ))}
              </div>
              <Link to="/sobre"
                className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded-xl text-white"
                style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                SABER MAIS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Photo collage */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3" style={{ height: "380px" }}>
                <div className="row-span-2 rounded-3xl overflow-hidden shadow-elevated">
                  <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80"
                    alt="3ADM equipa" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=70"
                    alt="Infraestrutura" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=70"
                    alt="Tecnologia" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-5 right-6 rounded-2xl p-4 text-center shadow-elevated"
                style={{ background: `linear-gradient(135deg, ${P}, ${NAVY})` }}>
                <div className="text-2xl font-black text-white">2018</div>
                <div className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Fundada em Junho</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. PARCEIROS ═══ */}
      <section className="py-12 border-t border-b" style={{ borderColor: "#EDE9F8" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>ECOSSISTEMA</div>
            <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
            <h2 className="text-2xl font-black uppercase" style={{ color: DARK }}>PARCERIAS ESTRATÉGICAS</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {PARTNERS.map(name => (
              <div key={name}
                className="px-5 py-2.5 rounded-xl border font-black text-sm cursor-default transition-all hover:shadow-elevated hover:-translate-y-0.5"
                style={{ borderColor: "#E5E0F0", color: DARK }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = P;
                  (e.currentTarget as HTMLElement).style.color = P;
                  (e.currentTarget as HTMLElement).style.background = "#F5F0FF";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#E5E0F0";
                  (e.currentTarget as HTMLElement).style.color = DARK;
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. ACONTECIMENTOS ═══ */}
      {highlights.length > 0 && (
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>INSTITUCIONAL</div>
              <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
              <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>ÚLTIMOS ACONTECIMENTOS</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {highlights.map((h: any) => (
                <article key={h.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-elevated transition-all">
                  {h.image_url && (
                    <div className="aspect-video overflow-hidden">
                      <img src={h.image_url} alt={h.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-xs font-black uppercase" style={{ color: P }}>{h.category}</span>
                    <h3 className="font-black text-base mt-1 mb-2 leading-snug line-clamp-2" style={{ color: DARK }}>{h.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{h.excerpt}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
                      <Calendar className="w-3 h-3" />
                      {new Date(h.created_at).toLocaleDateString("pt-PT")}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ 8. BLOG PREVIEW ═══ */}
      {blogPosts.length > 0 && (
        <section className="py-14" style={{ background: "#F5F3FF" }}>
          <div className="container mx-auto px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>CONHECIMENTO</div>
                <div className="w-12 h-1 mb-4" style={{ background: GOLD }} />
                <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>BLOG TÉCNICO</h2>
              </div>
              <Link to="/blog" className="hidden md:inline-flex items-center gap-2 text-sm font-black hover:underline" style={{ color: P }}>
                VER TODOS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {blogPosts.map((a: any) => (
                <Link key={a.id} to="/blog/$slug" params={{ slug: a.slug }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-elevated transition-all">
                  <div className="aspect-video overflow-hidden bg-gray-100">
                    <img src={a.image_url} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-black uppercase" style={{ color: P }}>{a.category}</span>
                    <h3 className="font-black text-base mt-1 mb-2 line-clamp-2" style={{ color: DARK }}>{a.title}</h3>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {a.read_time}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ 9. CONTACTO STRIP ═══ */}
      <section className="py-14" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>CONTACTOS</div>
              <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
              <h2 className="text-3xl font-black uppercase text-white leading-tight mb-5">FALE CONNOSCO</h2>
              <div className="space-y-3">
                {[
                  { Icon: MapPin, t: "Centralidade do Sequele, Bloco 6, Luanda, Angola" },
                  { Icon: Phone, t: "(+244) 950 612 310", href: "tel:+244950612310" },
                  { Icon: Mail, t: "comercial@3adm.co.ao", href: "mailto:comercial@3adm.co.ao" },
                ].map(({ Icon, t, href }) => (
                  <div key={t} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "rgba(245,196,0,0.15)" }}>
                      <Icon className="w-4 h-4" style={{ color: GOLD }} />
                    </div>
                    {href
                      ? <a href={href} className="text-white/80 hover:text-white transition-colors font-semibold text-sm">{t}</a>
                      : <span className="text-white/80 font-semibold text-sm">{t}</span>
                    }
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-white/60 mb-2">
                Segunda a Sábado, <strong className="text-white">08:00 – 17:00</strong>.
                A nossa equipa responde rapidamente.
              </p>
              <a
                href={whatsappLink("Olá 3ADM! Gostaria de agendar uma reunião.")}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl font-black text-sm hover:scale-105 transition-transform"
                style={{ background: GOLD, color: DARK }}>
                <MessageCircle className="w-4 h-4" /> FALAR NO WHATSAPP
              </a>
              <Link to="/contacto"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-black text-sm text-white border-2 hover:bg-white/10 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.25)" }}>
                FORMULÁRIO DE CONTACTO <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
