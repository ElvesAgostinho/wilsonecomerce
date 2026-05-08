import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MessageCircle, Shield, Server, Wifi,
  Camera, Code2, Cloud, CheckCircle2, Phone, Mail, MapPin, Clock, Calendar, Cpu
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
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Code2,
    title: "Desenvolvimento de Software",
    desc: "Sistemas de gestão, web design e soluções personalizadas com Dolibarr & Zimbra.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Cpu,
    title: "Automações IA",
    desc: "Chatbots inteligentes, automação de fluxos de trabalho e inteligência artificial aplicada.",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Shield,
    title: "Segurança da Informação",
    desc: "Firewalls pfSense & Sophos, VPNs, protecção de endpoints e auditoria de segurança.",
    img: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Camera,
    title: "Videovigilância CCTV",
    desc: "Sistemas profissionais de câmeras IP, gravação 24/7 e monitorização remota.",
    img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Wifi,
    title: "Redes & Wi-Fi",
    desc: "Switches geridos, access points de alta densidade e cobertura para escritórios.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Cloud,
    title: "Nuvem Privada",
    desc: "OpenStack, OwnCloud e soluções de cloud privada — dados sob o seu controlo.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  },
];

const PARTNERS = [
  { name: "HP", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/HP_logo_2012.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "pfSense", logo: "https://www.pfsense.org/img/pfsense-logo.png" },
  { name: "Sophos", logo: "https://news.sophos.com/wp-content/uploads/2016/11/sophos-logo-color.png" },
  { name: "Zimbra", logo: "https://www.zimbra.com/wp-content/themes/zimbra/img/logo-zimbra.svg" },
  { name: "OwnCloud", logo: "https://owncloud.com/wp-content/uploads/2018/11/logo-owncloud-footer.png" },
  { name: "OpenStack", logo: "https://www.openstack.org/assets/openstack-logo/openstack-logo-full.svg" },
  { name: "Dolibarr", logo: "https://www.dolibarr.org/images/dolibarr_logo.png" },
  { name: "Untangle", logo: "https://www.untangle.com/wp-content/uploads/2018/11/untangle_logo.png" },
  { name: "XigmaNAS", logo: "https://www.xigmanas.com/images/xigmanas_logo.png" },
  { name: "TrueNAS", logo: "https://www.truenas.com/wp-content/uploads/2020/06/TrueNAS_Logo_Horizontal_Color.png" },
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
        {/* ── Hero image — absolute na metade direita da section ── */}
        <div className="absolute inset-0 hidden lg:block pointer-events-none">
          {/* A imagem ocupa só a metade direita */}
          <div className="absolute top-0 bottom-0 right-0" style={{ left: "50%" }}>
            {/* Fade esquerda para fundir com o gradiente */}
            <div className="absolute inset-0 z-10"
              style={{ background: "linear-gradient(to right, #23086B 0%, rgba(35,8,107,0.6) 15%, transparent 45%)" }} />
            {/* Fade baixo */}
            <div className="absolute bottom-0 left-0 right-0 z-10"
              style={{ height: 80, background: "linear-gradient(to top, #23086B 0%, transparent 100%)" }} />
            <img
              src="/assets/hero-3adm.png"
              alt="3ADM — Data center e infraestrutura tecnológica"
              className="w-full h-full object-cover object-left-top animate-slow-zoom"
              style={{ opacity: 0.88, transformOrigin: "center right" }}
            />
          </div>
        </div>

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

        {/* ── Text content — apenas metade esquerda ── */}
        <div className="relative z-10" style={{ paddingLeft: "max(1.5rem, calc((100vw - 1280px) / 2 + 1.5rem))", paddingRight: 0 }}>
          <div className="max-w-[50%] py-24 pr-10" style={{ minHeight: "82vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h1 className="font-semibold text-white uppercase leading-tight mb-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "1px" }}>
              Impulsionando o
              <span className="block" style={{ color: GOLD }}>Sucesso</span>
              Tecnológico
            </h1>

            <div className="mb-5" style={{ width: 55, height: 4, background: GOLD }} />

            <p className="text-white/80 font-light leading-relaxed mb-8 max-w-xs" style={{ fontSize: "1.05rem" }}>
              Comércio e prestação de serviços especializados em TI.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/servicos"
                className="inline-flex items-center gap-2 px-8 py-3 font-medium text-sm uppercase tracking-widest hover:opacity-90 transition-opacity"
                style={{ background: GOLD, color: DARK }}>
                SABER MAIS <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/cotacao"
                className="inline-flex items-center gap-2 px-8 py-3 font-medium text-sm uppercase tracking-widest border border-white/60 text-white hover:bg-white/10 transition-all">
                SOLICITAR COTAÇÃO
              </Link>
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
                <div className="text-3xl md:text-4xl font-bold mb-1 group-hover:scale-110 transition-transform inline-block"
                  style={{ color: P }}>{s.n}</div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{s.l}</div>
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
                <h2 className="text-3xl font-bold uppercase" style={{ color: DARK }}>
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
            <h2 className="text-3xl font-bold uppercase" style={{ color: DARK }}>O QUE FAZEMOS</h2>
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
                {/* Image Collage — alternating order */}
                <div className={`relative w-full aspect-[4/3] flex items-center justify-center group ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  {/* Dotted background pattern (top left) */}
                  <div className="absolute -top-4 -left-4 w-32 h-32 opacity-30 z-0"
                       style={{ backgroundImage: `radial-gradient(${NAVY} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />
                  
                  {/* Dotted background pattern (bottom right) */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-30 z-0"
                       style={{ backgroundImage: `radial-gradient(${P} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />

                  {/* Collage Wrapper */}
                  <div className="relative w-[92%] h-[92%] z-10">
                    <svg width="0" height="0" className="absolute">
                      <defs>
                        <clipPath id={`collage-mask-${i}`} clipPathUnits="objectBoundingBox">
                          {/* Col 1 */}
                          <rect x="0" y="0.15" width="0.31" height="0.45" />
                          <rect x="0" y="0.63" width="0.31" height="0.37" />
                          
                          {/* Col 2 */}
                          <rect x="0.34" y="0" width="0.34" height="0.55" />
                          <rect x="0.34" y="0.58" width="0.34" height="0.42" />
                          
                          {/* Col 3 */}
                          <rect x="0.71" y="0.10" width="0.20" height="0.20" />
                          <rect x="0.71" y="0.33" width="0.29" height="0.45" />
                          <rect x="0.71" y="0.81" width="0.26" height="0.15" />
                        </clipPath>
                      </defs>
                    </svg>

                    <div className="absolute inset-0 bg-gray-100" style={{ clipPath: `url(#collage-mask-${i})`, WebkitClipPath: `url(#collage-mask-${i})` }}>
                      <img
                        src={svc.img}
                        alt={svc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
                      />
                      {/* Subtle overlay */}
                      <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700"
                        style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} />
                    </div>
                  </div>

                  {/* Icon badge */}
                  <div className="absolute bottom-4 left-4 w-16 h-16 rounded-xl flex items-center justify-center shadow-elevated z-20 transition-transform group-hover:-translate-y-2"
                    style={{ background: GOLD }}>
                    <svc.Icon className="w-8 h-8" style={{ color: DARK }} />
                  </div>
                </div>

                {/* Text */}
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>
                    3ADM · {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="w-10 h-1 mb-4" style={{ background: GOLD }} />
                  <h3 className="text-2xl font-bold uppercase leading-tight mb-4" style={{ color: DARK }}>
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

      {/* ═══ 4b. BARRA DE SERVIÇOS / TRUST BAR ═══ */}
      <section className="bg-white border-y" style={{ borderColor: "#EDE9F8" }}>
        <div className="container mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-purple-100">
            {[
              {
                icon: (
                  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                    <circle cx="20" cy="20" r="20" fill="#F5F0FF" />
                    <path d="M20 12c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z" fill="#6B21A8"/>
                    <path d="M20 16v4l3 2-1 1.7-3.5-2.2V16H20z" fill="#F5C400"/>
                  </svg>
                ),
                label: "Entrega Rápida",
                sub: "Luanda 24-48h · País 3-5 dias",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                    <circle cx="20" cy="20" r="20" fill="#F5F0FF" />
                    <path d="M20 11l-9 4v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11v-6l-9-4z" fill="#6B21A8" opacity=".2"/>
                    <path d="M20 13l-7 3.1v4.9c0 3.9 3 7.6 7 8.6 4-1 7-4.7 7-8.6v-4.9L20 13z" fill="#6B21A8"/>
                    <path d="M17 20l2 2 4-4" stroke="#F5C400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Garantia Oficial",
                sub: "12 meses do fabricante",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                    <circle cx="20" cy="20" r="20" fill="#F5F0FF" />
                    <path d="M20 11c-2.8 0-5 2.2-5 5 0 1.9 1 3.5 2.5 4.4V22l-4 2v3h13v-3l-4-2v-1.6C24 19.5 25 17.9 25 16c0-2.8-2.2-5-5-5z" fill="#6B21A8"/>
                    <circle cx="26" cy="26" r="5" fill="#F5C400"/>
                    <path d="M24 26l1.5 1.5L28 24" stroke="#1A1F6E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Devoluções",
                sub: "No prazo de 7 dias",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                    <circle cx="20" cy="20" r="20" fill="#F5F0FF" />
                    <path d="M28 25.4l-3.5-.4c-.8-.1-1.6.2-2.2.8l-2.5 2.5c-3.7-1.9-6.7-4.9-8.6-8.6l2.5-2.5c.6-.6.9-1.4.8-2.2L14.1 11c-.2-1-.9-1.7-2-1.7H10c-1.1 0-2 .9-2 2 0 10 8 18 18 18 1.1 0 2-.9 2-2v-2c.1-1-.6-1.8-1.6-1.9h-.4z" fill="#6B21A8"/>
                  </svg>
                ),
                label: "Call Center",
                sub: "+244 950 612 310",
              },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-4 px-6 py-4 hover:bg-purple-50 transition-colors group">
                <div className="shrink-0 group-hover:scale-110 transition-transform">{icon}</div>
                <div>
                  <div className="font-black text-sm" style={{ color: "#1A1F6E" }}>{label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. SOBRE NÓS STRIP ═══ */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs font-bold tracking-widest mb-3 uppercase" style={{ color: P }}>
                SOBRE NÓS
              </div>
              <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
              <h2 className="text-3xl font-bold uppercase leading-tight mb-5" style={{ color: DARK }}>
                TECNOLOGIA COM <span style={{ color: P }}>EXPERIÊNCIA E INOVAÇÃO</span>
              </h2>
              <p className="text-gray-500 font-light leading-relaxed mb-6 text-lg">
                Fundada em <strong>junho de 2018</strong>, a 3ADM tem como objetivo principal a
                comercialização e a prestação de serviços especializados em tecnologia de informação.
                Contamos com uma equipa técnica altamente qualificada.
              </p>
              
              {/* Pills / Tags instead of simple checkmarks */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {[
                  "Infraestrutura de TI", "Segurança da Informação",
                  "Videovigilância CCTV", "Servidores Win & Linux",
                  "Desenvolvimento SW", "Nuvem Privada",
                ].map(e => (
                  <div key={e} className="flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded-full border border-gray-100 bg-gray-50/80 transition-colors hover:border-purple-200" style={{ color: DARK }}>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: P }} />
                    {e}
                  </div>
                ))}
              </div>
              
              <Link to="/sobre"
                className="inline-flex items-center gap-2 font-medium tracking-widest text-sm px-8 py-3.5 rounded-xl text-white hover:shadow-lg transition-all"
                style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                SABER MAIS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Photo collage — SISTEC Style */}
            <div className="relative w-full aspect-square flex items-center justify-center group">
              {/* Dotted background pattern */}
              <div className="absolute -top-8 -left-8 w-40 h-40 opacity-30 z-0"
                   style={{ backgroundImage: `radial-gradient(${NAVY} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 opacity-30 z-0"
                   style={{ backgroundImage: `radial-gradient(${GOLD} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />

              {/* Collage Wrapper */}
              <div className="relative w-[95%] h-[95%] z-10">
                <svg width="0" height="0" className="absolute">
                  <defs>
                    {/* A slightly different mask for variety (more balanced blocks) */}
                    <clipPath id="sobre-mask" clipPathUnits="objectBoundingBox">
                      <rect x="0" y="0.05" width="0.48" height="0.60" />
                      <rect x="0" y="0.68" width="0.48" height="0.32" />
                      
                      <rect x="0.51" y="0" width="0.49" height="0.45" />
                      <rect x="0.51" y="0.48" width="0.49" height="0.47" />
                    </clipPath>
                  </defs>
                </svg>

                <div className="absolute inset-0 bg-gray-100" style={{ clipPath: `url(#sobre-mask)`, WebkitClipPath: `url(#sobre-mask)` }}>
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                    alt="3ADM Equipa Técnica"
                    className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-[1.5s]"
                  />
                  <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.08] transition-opacity duration-700"
                    style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} />
                </div>
              </div>

              {/* Elegant Glassmorphism Badge */}
              <div className="absolute bottom-4 left-4 lg:-left-6 rounded-2xl p-5 text-center shadow-2xl backdrop-blur-md border border-white/20 z-20 transition-transform group-hover:-translate-y-2"
                style={{ background: `rgba(26, 31, 110, 0.85)` }}>
                <div className="text-3xl font-bold text-white mb-1" style={{ color: GOLD }}>2018</div>
                <div className="text-[10px] font-semibold text-white/90 uppercase tracking-widest">Fundada em Junho</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. PARCEIROS — Carrossel Dinâmico SISTEC Style ═══ */}
      <section className="py-16 bg-white overflow-hidden border-t border-b border-gray-100">
        <div className="container mx-auto px-6 mb-10 text-center">
          <div className="text-xs font-bold tracking-widest mb-3 uppercase" style={{ color: P }}>ECOSSISTEMA</div>
          <div className="w-12 h-1 mx-auto mb-5" style={{ background: GOLD }} />
          <h2 className="text-2xl font-bold uppercase" style={{ color: DARK }}>PARCERIAS ESTRATÉGICAS</h2>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
          {/* Marquee Container */}
          <div className="animate-marquee flex items-center gap-24 whitespace-nowrap py-12">
            {[...PARTNERS, ...PARTNERS].map((p, index) => (
              <div 
                key={`${p.name}-${index}`} 
                className="flex items-center justify-center transition-all duration-500 hover:scale-110 min-w-[200px]"
              >
                <img 
                  src={p.logo} 
                  alt={p.name} 
                  className="h-14 md:h-16 w-auto object-contain transition-all duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `<span class="text-xl font-black uppercase tracking-tighter" style="color: ${NAVY}">${p.name}</span>`;
                    }
                  }}
                />
              </div>
            ))}
          </div>
          
          {/* Overlay Gradients for smooth fade effect */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </section>

      {/* ═══ 7. ACONTECIMENTOS ═══ */}
      {highlights.length > 0 && (
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>INSTITUCIONAL</div>
              <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
              <h2 className="text-3xl font-bold uppercase" style={{ color: DARK }}>ÚLTIMOS ACONTECIMENTOS</h2>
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
