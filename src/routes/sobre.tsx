import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowRight, Target, Eye, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export const Route = createFileRoute("/sobre")({ component: Sobre });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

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

const EXPERTISE = [
  "Infraestrutura de TI",
  "Segurança da Informação",
  "Sistemas de Videovigilância (CCTV)",
  "Servidores Windows & Linux",
  "Desenvolvimento de Software",
  "Computação em Nuvem Privada",
  "Web Design",
];

const VALORES = [
  { v: "Foco no cliente" },
  { v: "Inovação contínua" },
  { v: "Ética e transparência" },
  { v: "Comprometimento com resultados" },
];

function Sobre() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${P} 100%)` }} className="relative overflow-hidden py-20">
        <div className="absolute inset-0 opacity-10 dots-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10 max-w-3xl mx-auto">
          <div className="text-xs font-bold tracking-widest mb-3 uppercase" style={{ color: GOLD }}>3ADM · Desde 2018</div>
          <div className="w-14 h-1 mx-auto mb-5" style={{ background: GOLD }} />
          <h1 className="text-4xl md:text-5xl font-bold uppercase text-white mb-5 leading-tight">
            SOBRE A <span style={{ color: GOLD }}>3ADM</span>
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Impulsionando o Sucesso Tecnológico — Comércio e Prestação de Serviços Especializados em TI em Angola.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 48h1440V24C1200 48 960 0 720 24 480 48 240 0 0 24z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Quem Somos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
          {/* Photo collage — SISTEC Style */}
          <div className="relative w-full aspect-square flex items-center justify-center group lg:pr-10">
            {/* Dotted background pattern */}
            <div className="absolute -top-8 -left-4 w-40 h-40 opacity-30 z-0"
                 style={{ backgroundImage: `radial-gradient(${NAVY} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />
            <div className="absolute -bottom-8 -right-4 w-40 h-40 opacity-30 z-0"
                 style={{ backgroundImage: `radial-gradient(${GOLD} 2.5px, transparent 2.5px)`, backgroundSize: '16px 16px' }} />

            {/* Collage Wrapper */}
            <div className="relative w-[95%] h-[95%] z-10">
              <svg width="0" height="0" className="absolute">
                <defs>
                  <clipPath id="sobre-page-mask" clipPathUnits="objectBoundingBox">
                    <rect x="0" y="0.05" width="0.48" height="0.60" />
                    <rect x="0" y="0.68" width="0.48" height="0.32" />
                    <rect x="0.51" y="0" width="0.49" height="0.45" />
                    <rect x="0.51" y="0.48" width="0.49" height="0.47" />
                  </clipPath>
                </defs>
              </svg>

              <div className="absolute inset-0 bg-gray-100" style={{ clipPath: `url(#sobre-page-mask)`, WebkitClipPath: `url(#sobre-page-mask)` }}>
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
            <div className="absolute bottom-4 left-0 rounded-2xl p-5 text-center shadow-2xl backdrop-blur-md border border-white/20 z-20 transition-transform group-hover:-translate-y-2"
              style={{ background: `rgba(26, 31, 110, 0.85)` }}>
              <div className="text-3xl font-bold text-white mb-1" style={{ color: GOLD }}>2018</div>
              <div className="text-[10px] font-semibold text-white/90 uppercase tracking-widest">Fundada em Junho</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="text-xs font-bold tracking-widest mb-2 uppercase" style={{ color: P }}>QUEM SOMOS</div>
            <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
            <h2 className="text-3xl md:text-4xl font-bold uppercase leading-tight mb-5" style={{ color: DARK }}>
              TECNOLOGIA COM <span style={{ color: P }}>EXPERIÊNCIA E INOVAÇÃO</span>
            </h2>
            <p className="text-gray-500 font-light text-lg leading-relaxed mb-4">
              Fundada em <strong>junho de 2018</strong>, a 3ADM tem como objetivo principal a comercialização e a
              prestação de serviços especializados em tecnologia de informação. Apesar de jovem, contamos com uma
              equipa técnica altamente qualificada e com ampla experiência.
            </p>
            <p className="text-gray-500 font-light text-lg leading-relaxed mb-8">
              Actuamos de forma flexível, adaptando os nossos serviços às necessidades específicas de cada cliente.
              O nosso maior compromisso é oferecer soluções de alta qualidade, com foco na eficiência, segurança e
              inovação, sempre buscando superar as expectativas dos nossos clientes.
            </p>

            {/* Areas of expertise Pills */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {EXPERTISE.map(e => (
                <div key={e} className="flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded-full border border-gray-100 bg-gray-50/80 transition-colors hover:border-purple-200" style={{ color: DARK }}>
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: P }} />
                  {e}
                </div>
              ))}
            </div>

            <Link to="/servicos"
              className="inline-flex items-center gap-2 font-medium tracking-widest text-sm px-8 py-3.5 rounded-lg text-white hover:shadow-lg transition-all"
              style={{ background: P }}>
              VER OS NOSSOS SERVIÇOS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Missão / Visão */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="text-xs font-bold tracking-widest mb-2 uppercase" style={{ color: P }}>O QUE NOS GUIA</div>
            <div className="w-12 h-1 mx-auto mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-bold uppercase" style={{ color: DARK }}>MISSÃO, VISÃO E VALORES</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Missão */}
            <div className="rounded-2xl p-8 text-white relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}>
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10" style={{ background: "white" }} />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative z-10"
                style={{ background: "rgba(255,255,255,0.15)" }}>
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="text-xs font-bold tracking-widest mb-3 uppercase relative z-10" style={{ color: GOLD }}>MISSÃO</div>
              <p className="text-white/90 leading-relaxed text-sm relative z-10">
                Oferecer soluções tecnológicas eficazes que impulsionem os resultados e a transformação digital dos nossos clientes.
              </p>
            </div>

            {/* Visão */}
            <div className="rounded-2xl p-8 text-white relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10" style={{ background: "white" }} />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative z-10"
                style={{ background: "rgba(255,255,255,0.15)" }}>
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div className="text-xs font-bold tracking-widest mb-3 uppercase relative z-10" style={{ color: GOLD }}>VISÃO</div>
              <p className="text-white/90 leading-relaxed text-sm relative z-10">
                Ser referência no mercado angolano de tecnologia, reconhecida pela excelência e inovação de nossos serviços.
              </p>
            </div>

            {/* Valores */}
            <div className="rounded-2xl p-8 bg-white border shadow-card" style={{ borderColor: "#E5E0F0" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "#F0EDF8" }}>
                <CheckCircle2 className="w-6 h-6" style={{ color: P }} />
              </div>
              <div className="text-xs font-bold tracking-widest mb-3 uppercase" style={{ color: P }}>VALORES</div>
              <ul className="space-y-3">
                {VALORES.map(({ v }) => (
                  <li key={v} className="flex items-center gap-2 text-sm font-semibold" style={{ color: DARK }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs shrink-0"
                      style={{ background: P }}>✓</span>
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="text-xs font-bold tracking-widest mb-2 uppercase" style={{ color: P }}>ECOSSISTEMA</div>
            <div className="w-12 h-1 mx-auto mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-bold uppercase" style={{ color: DARK }}>PARCERIAS ESTRATÉGICAS</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Estabelecemos parcerias com empresas e plataformas reconhecidas mundialmente para oferecer as melhores soluções aos nossos clientes.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {PARTNERS.map(p => (
              <div key={p.name}
                className="flex items-center justify-center p-4 transition-all duration-300 hover:scale-105"
              >
                <img 
                  src={p.logo} 
                  alt={p.name} 
                  className="h-10 md:h-12 w-auto object-contain transition-all duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `<span class="text-lg font-bold uppercase tracking-tight" style="color: ${DARK}">${p.name}</span>`;
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "2018", l: "Fundada em Junho" },
              { n: "7+", l: "Anos de Experiência" },
              { n: "11", l: "Parceiros Tecnológicos" },
              { n: "7", l: "Áreas de Especialidade" },
            ].map(s => (
              <div key={s.l}>
                <div className="text-4xl md:text-5xl font-bold mb-1" style={{ color: GOLD }}>{s.n}</div>
                <div className="text-xs font-medium text-white/70 uppercase tracking-wide">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: `linear-gradient(135deg, ${P}, #4A1080)` }} className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 dots-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h2 className="text-3xl font-bold uppercase text-white mb-3">VAMOS TRABALHAR JUNTOS?</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            A nossa equipa está pronta para analisar as necessidades da sua empresa e apresentar a solução ideal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={whatsappLink("Olá 3ADM, gostaria de saber mais sobre os vossos serviços.")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 font-medium tracking-widest text-sm px-8 py-4 rounded-lg hover:scale-105 transition-transform"
              style={{ background: GOLD, color: DARK }}>
              <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
            </a>
            <Link to="/contacto"
              className="inline-flex items-center gap-2 font-medium tracking-widest text-sm px-8 py-4 rounded-lg border-2 text-white hover:bg-white/10 transition-colors"
              style={{ borderColor: GOLD, color: GOLD }}>
              CONTACTAR <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
