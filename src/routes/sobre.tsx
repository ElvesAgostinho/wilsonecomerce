import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowRight, Target, Eye, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export const Route = createFileRoute("/sobre")({ component: Sobre });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

const PARTNERS = [
  "HP", "Microsoft", "OwnCloud", "pfSense", "Zimbra",
  "Dolibarr", "Sophos", "OpenStack", "Untangle", "XigmaNAS", "FreeNAS",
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
          <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>3ADM · Desde 2018</div>
          <div className="w-14 h-1 mx-auto mb-5" style={{ background: GOLD }} />
          <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-5 leading-tight">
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
          {/* Photo collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3" style={{ height: "400px" }}>
              <div className="row-span-2 rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
                  alt="3ADM equipa"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
                  alt="Infraestrutura"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80"
                  alt="Tecnologia"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Decorations */}
            <div className="absolute -bottom-3 -left-3 w-24 h-4 rounded-full" style={{ background: GOLD }} />
            <div className="absolute -top-3 -right-3 w-16 h-16 rounded-2xl opacity-20" style={{ background: P }} />
            {/* Founded badge */}
            <div className="absolute -bottom-5 right-8 rounded-2xl p-4 text-center shadow-elevated"
              style={{ background: `linear-gradient(135deg, ${P}, ${NAVY})` }}>
              <div className="text-3xl font-black text-white">2018</div>
              <div className="text-xs font-bold text-white/60 uppercase tracking-widest">Fundada em Junho</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>QUEM SOMOS</div>
            <div className="w-12 h-1 mb-5" style={{ background: GOLD }} />
            <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight mb-5" style={{ color: DARK }}>
              TECNOLOGIA COM <span style={{ color: P }}>EXPERIÊNCIA E INOVAÇÃO</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Fundada em <strong>junho de 2018</strong>, a 3ADM tem como objetivo principal a comercialização e a
              prestação de serviços especializados em tecnologia de informação. Apesar de jovem, contamos com uma
              equipa técnica altamente qualificada e com ampla experiência.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Actuamos de forma flexível, adaptando os nossos serviços às necessidades específicas de cada cliente.
              O nosso maior compromisso é oferecer soluções de alta qualidade, com foco na eficiência, segurança e
              inovação, sempre buscando superar as expectativas dos nossos clientes.
            </p>

            {/* Areas of expertise */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {EXPERTISE.map(e => (
                <div key={e} className="flex items-center gap-2 text-sm font-semibold" style={{ color: DARK }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: P }} />
                  {e}
                </div>
              ))}
            </div>

            <Link to="/servicos"
              className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg text-white hover:opacity-90 transition-all"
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
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>O QUE NOS GUIA</div>
            <div className="w-12 h-1 mx-auto mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>MISSÃO, VISÃO E VALORES</h2>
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
              <div className="text-xs font-black tracking-widest mb-3 uppercase relative z-10" style={{ color: GOLD }}>MISSÃO</div>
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
              <div className="text-xs font-black tracking-widest mb-3 uppercase relative z-10" style={{ color: GOLD }}>VISÃO</div>
              <p className="text-white/90 leading-relaxed text-sm relative z-10">
                Ser referência no mercado angolano de tecnologia, reconhecida pela excelência e inovação de nossos serviços.
              </p>
            </div>

            {/* Valores */}
            <div className="rounded-2xl p-8 bg-white border shadow-card" style={{ borderColor: "#E5E0F0" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "#F0EDF8" }}>
                <CheckCircle2 className="w-6 h-6" style={{ color: P }} />
              </div>
              <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: P }}>VALORES</div>
              <ul className="space-y-3">
                {VALORES.map(({ v }) => (
                  <li key={v} className="flex items-center gap-2 text-sm font-bold" style={{ color: DARK }}>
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
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>ECOSSISTEMA</div>
            <div className="w-12 h-1 mx-auto mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>PARCERIAS ESTRATÉGICAS</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Estabelecemos parcerias com empresas e plataformas reconhecidas mundialmente para oferecer as melhores soluções aos nossos clientes.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {PARTNERS.map(p => (
              <div key={p}
                className="px-6 py-3 rounded-xl border font-black text-sm transition-all hover:shadow-elevated hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E5E0F0", color: DARK }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = P; (e.currentTarget as HTMLElement).style.color = P; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E0F0"; (e.currentTarget as HTMLElement).style.color = DARK; }}>
                {p}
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
                <div className="text-4xl md:text-5xl font-black mb-1" style={{ color: GOLD }}>{s.n}</div>
                <div className="text-xs font-bold text-white/50 uppercase tracking-wide">{s.l}</div>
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
          <h2 className="text-3xl font-black uppercase text-white mb-3">VAMOS TRABALHAR JUNTOS?</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            A nossa equipa está pronta para analisar as necessidades da sua empresa e apresentar a solução ideal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={whatsappLink("Olá 3ADM, gostaria de saber mais sobre os vossos serviços.")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg hover:scale-105 transition-transform"
              style={{ background: GOLD, color: DARK }}>
              <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
            </a>
            <Link to="/contacto"
              className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg border-2 text-white hover:bg-white/10 transition-colors"
              style={{ borderColor: GOLD, color: GOLD }}>
              CONTACTAR <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
