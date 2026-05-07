import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MessageCircle, Shield, Server, Wifi,
  Camera, Code2, Cloud, CheckCircle2, Phone, Mail, MapPin,
} from "lucide-react";
import { whatsappLink } from "@/lib/format";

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
  return (
    <div>
      {/* ═══ 1. HERO FULL-SCREEN ═══ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${P} 60%, #3B0D6F 100%)` }}>

        {/* Background pattern */}
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.07 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex" width="60" height="52" patternUnits="userSpaceOnUse">
                <polygon points="30,2 56,16 56,36 30,50 4,36 4,16"
                  fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex)" />
          </svg>
        </div>

        {/* Glow blobs */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(245,196,0,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)" }} />

        <div className="container mx-auto px-6 py-24 relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-8"
              style={{ background: "rgba(245,196,0,0.15)", color: GOLD, border: "1px solid rgba(245,196,0,0.3)" }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: GOLD }} />
              Fundada em 2018 · Luanda, Angola
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 uppercase">
              Impulsionando o{" "}
              <span style={{ color: GOLD }}>Sucesso</span>
              <br />Tecnológico
            </h1>

            <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-xl">
              Comércio e prestação de serviços especializados em TI. Infraestrutura, segurança,
              servidores, CCTV e muito mais — com parceiros reconhecidos mundialmente.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappLink("Olá 3ADM! Gostaria de solicitar uma cotação para a minha empresa.")}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-black text-base hover:scale-105 transition-transform"
                style={{ background: GOLD, color: DARK }}>
                <MessageCircle className="w-5 h-5" /> SOLICITAR COTAÇÃO
              </a>
              <Link to="/servicos"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-black text-base text-white border-2 hover:bg-white/10 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}>
                VER SERVIÇOS <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" fill="white"
            style={{ display: "block", height: 80 }}>
            <path d="M0 80V40C240 0 480 80 720 40 960 0 1200 80 1440 40V80z" />
          </svg>
        </div>
      </section>

      {/* ═══ 2. STATS BAR ═══ */}
      <section className="bg-white py-10 border-b" style={{ borderColor: "#EDE9F8" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(s => (
              <div key={s.l} className="group">
                <div className="text-4xl md:text-5xl font-black mb-1 group-hover:scale-110 transition-transform inline-block"
                  style={{ color: P }}>{s.n}</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. SERVIÇOS (alternating sections — SISTEC style) ═══ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>
              ÁREAS DE NEGÓCIO
            </div>
            <div className="w-14 h-1 mx-auto mb-5" style={{ background: GOLD }} />
            <h2 className="text-4xl font-black uppercase" style={{ color: DARK }}>
              O QUE FAZEMOS
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Soluções tecnológicas integradas para empresas de todos os sectores em Angola.
            </p>
          </div>

          <div className="space-y-20">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                style={{ direction: i % 2 === 1 ? "rtl" : "ltr" }}
              >
                {/* Image */}
                <div style={{ direction: "ltr" }} className="relative group">
                  <div className="rounded-3xl overflow-hidden shadow-elevated"
                    style={{ height: 340 }}>
                    <img
                      src={svc.img}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 opacity-30 rounded-3xl"
                      style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} />
                  </div>
                  {/* Icon badge */}
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center shadow-elevated"
                    style={{ background: GOLD }}>
                    <svc.Icon className="w-8 h-8" style={{ color: DARK }} />
                  </div>
                  {/* Decorator */}
                  <div className="absolute -top-3 -left-3 w-20 h-5 rounded-full"
                    style={{ background: P, opacity: 0.3 }} />
                </div>

                {/* Text */}
                <div style={{ direction: "ltr" }}>
                  <div className="text-xs font-black tracking-widest mb-3 uppercase"
                    style={{ color: P }}>
                    3ADM · {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
                  <h3 className="text-3xl font-black uppercase leading-tight mb-5"
                    style={{ color: DARK }}>
                    {svc.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-lg mb-8">{svc.desc}</p>
                  <a
                    href={whatsappLink(`Olá 3ADM! Tenho interesse em ${svc.title}. Podem enviar mais informações?`)}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-xl text-white hover:opacity-90 transition-all hover:translate-x-1"
                    style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}>
                    SABER MAIS <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. SOBRE NÓS STRIP ═══ */}
      <section className="py-20" style={{ background: "#F5F3FF" }}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div>
              <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>
                SOBRE NÓS
              </div>
              <div className="w-12 h-1 mb-6" style={{ background: GOLD }} />
              <h2 className="text-4xl font-black uppercase leading-tight mb-6" style={{ color: DARK }}>
                TECNOLOGIA COM <span style={{ color: P }}>EXPERIÊNCIA E INOVAÇÃO</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4 text-base">
                Fundada em <strong>junho de 2018</strong>, a 3ADM tem como objetivo principal a
                comercialização e a prestação de serviços especializados em tecnologia de
                informação. Contamos com uma equipa técnica altamente qualificada e com ampla
                experiência em diversas áreas de TI.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8 text-base">
                Actuamos de forma flexível, adaptando os nossos serviços às necessidades
                específicas de cada cliente. Estabelecemos parcerias estratégicas com empresas
                reconhecidas mundialmente para oferecer soluções de alta qualidade.
              </p>

              {/* 7 expertise areas */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Infraestrutura de TI", "Segurança da Informação",
                  "Videovigilância CCTV", "Servidores Windows & Linux",
                  "Desenvolvimento de Software", "Computação em Nuvem Privada",
                  "Web Design",
                ].map(e => (
                  <div key={e} className="flex items-center gap-2 text-sm font-semibold"
                    style={{ color: DARK }}>
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: P }} />
                    {e}
                  </div>
                ))}
              </div>

              <Link to="/sobre"
                className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-xl text-white hover:opacity-90 transition-all"
                style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                SABER MAIS SOBRE NÓS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Photo collage */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3" style={{ height: "460px" }}>
                <div className="row-span-2 rounded-3xl overflow-hidden shadow-elevated">
                  <img
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80"
                    alt="3ADM equipa" className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=70"
                    alt="Infraestrutura" className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=70"
                    alt="Tecnologia" className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Founded badge */}
              <div className="absolute -bottom-6 right-6 rounded-2xl p-5 text-center shadow-elevated"
                style={{ background: `linear-gradient(135deg, ${P}, ${NAVY})` }}>
                <div className="text-3xl font-black text-white">2018</div>
                <div className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Fundada em Junho</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. PARCEIROS ═══ */}
      <section className="py-16 bg-white border-t" style={{ borderColor: "#EDE9F8" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>
              ECOSSISTEMA
            </div>
            <div className="w-14 h-1 mx-auto mb-5" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>PARCERIAS ESTRATÉGICAS</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Trabalhamos com as marcas mais reconhecidas da indústria tecnológica mundial.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {PARTNERS.map(name => (
              <div key={name}
                className="px-6 py-3 rounded-xl border font-black text-sm cursor-default transition-all hover:shadow-elevated hover:-translate-y-0.5"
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

      {/* ═══ 6. CONTACTO STRIP ═══ */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>
                CONTACTOS
              </div>
              <div className="w-12 h-1 mb-6" style={{ background: GOLD }} />
              <h2 className="text-4xl font-black uppercase text-white leading-tight mb-6">
                FALE CONNOSCO
              </h2>
              <div className="space-y-4">
                {[
                  { Icon: MapPin, t: "Centralidade do Sequele, Bloco 6, Luanda, Angola" },
                  { Icon: Phone, t: "(+244) 950 612 310", href: "tel:+244950612310" },
                  { Icon: Mail, t: "comercial@3adm.co.ao", href: "mailto:comercial@3adm.co.ao" },
                ].map(({ Icon, t, href }) => (
                  <div key={t} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "rgba(245,196,0,0.15)" }}>
                      <Icon className="w-5 h-5" style={{ color: GOLD }} />
                    </div>
                    {href
                      ? <a href={href} className="text-white/80 hover:text-white transition-colors font-semibold">{t}</a>
                      : <span className="text-white/80 font-semibold">{t}</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-white/60 text-lg mb-2">
                Estamos disponíveis de <strong className="text-white">Segunda a Sábado</strong>, das{" "}
                <strong className="text-white">08:00 às 17:00</strong>. Entre em contacto e a nossa
                equipa responderá o mais brevemente possível.
              </p>
              <a
                href={whatsappLink("Olá 3ADM! Gostaria de agendar uma reunião para discutir as necessidades da minha empresa.")}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-black text-base hover:scale-105 transition-transform"
                style={{ background: GOLD, color: DARK }}>
                <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
              </a>
              <Link to="/contacto"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-black text-sm text-white border-2 hover:bg-white/10 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.25)" }}>
                VER FORMULÁRIO DE CONTACTO <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
