import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export const Route = createFileRoute("/sobre")({ component: Sobre });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

const VALORES = [
  { t: "Excelência", d: "Comprometemo-nos com os mais altos padrões de qualidade em tudo o que fazemos." },
  { t: "Inovação", d: "Buscamos constantemente as melhores e mais actuais soluções tecnológicas." },
  { t: "Confiança", d: "Construímos relações duradouras baseadas na transparência e na honestidade." },
  { t: "Proximidade", d: "Estamos sempre próximos dos nossos clientes, antes, durante e após a venda." },
];

function Sobre() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} className="relative overflow-hidden py-16">
        <div className="absolute inset-0 opacity-10 dots-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: GOLD }}>3ADM</div>
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-4">SOBRE A 3ADM</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Impulsionando o Sucesso Tecnológico — Comércio e Prestação de Serviços em Angola.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40h1440V20C1200 40 960 0 720 20 480 40 240 0 0 20z" fill="white" /></svg>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 h-80">
              <div className="row-span-2 rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=70" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=70" alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-3 -left-3 w-20 h-3 rounded" style={{ background: GOLD }} />
          </div>
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>QUEM SOMOS</div>
            <div className="w-12 h-1 mb-4" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase mb-5" style={{ color: DARK }}>
              IMPULSIONANDO O SUCESSO{" "}
              <span style={{ color: P }}>TECNOLÓGICO</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              A <strong>3ADM</strong> é uma empresa angolana especializada no Comércio e Prestação de Serviços tecnológicos.
              Fundada com a missão de trazer ao mercado angolano as melhores soluções em Tecnologia de Informação,
              contamos com uma equipa técnica certificada e comprometida com a excelência.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Fornecemos equipamentos originais das melhores marcas mundiais — Cisco, Ubiquiti, Dell, HP, Hikvision e mais —
              com instalação, configuração e suporte técnico incluídos. Estamos localizados na <strong>Centralidade do Sequele, Bloco 6</strong>, Luanda.
            </p>
            <ul className="space-y-2 mb-6">
              {["Equipamentos originais com garantia", "Equipa técnica certificada", "Atendimento personalizado", "Cobertura em todo o território nacional"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm font-semibold" style={{ color: DARK }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: P }} /> {f}
                </li>
              ))}
            </ul>
            <Link to="/contacto" className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg text-white hover:opacity-90"
              style={{ background: P }}>
              FALE CONNOSCO <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>O QUE NOS MOVE</div>
            <div className="w-12 h-1 mx-auto mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>OS NOSSOS VALORES</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALORES.map(v => (
              <div key={v.t} className="bg-white rounded-2xl p-6 border text-center hover:shadow-elevated transition-all hover:-translate-y-1"
                style={{ borderColor: "#E5E0F0" }}>
                <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center font-black text-lg text-white"
                  style={{ background: `linear-gradient(135deg, ${P}, #8B35C9)` }}>
                  {v.t[0]}
                </div>
                <h3 className="font-black text-base mb-2" style={{ color: DARK }}>{v.t}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            { Icon: MapPin, t: "Localização", v: "Centralidade do Sequele, Bloco 6, Luanda, Angola" },
            { Icon: Phone, t: "Contacto", v: "(+244) 950 612 310\ncomercial@3adm.co.ao" },
            { Icon: Clock, t: "Horário", v: "Segunda a Sábado\n08:00 – 17:00" },
          ].map(({ Icon, t, v }) => (
            <div key={t} className="rounded-2xl p-6 text-center border" style={{ borderColor: "#E5E0F0" }}>
              <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: "#F0EDF8" }}>
                <Icon className="w-6 h-6" style={{ color: P }} />
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide mb-2" style={{ color: DARK }}>{t}</h3>
              <p className="text-sm text-gray-500 whitespace-pre-line">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: `linear-gradient(135deg, ${P}, #4A1080)` }} className="py-14">
        <div className="container mx-auto px-4 text-center">
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h2 className="text-2xl font-black uppercase text-white mb-4">VAMOS TRABALHAR JUNTOS?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={whatsappLink("Olá 3ADM, gostaria de saber mais sobre os vossos serviços.")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg" style={{ background: GOLD, color: DARK }}>
              <MessageCircle className="w-4 h-4" /> FALAR NO WHATSAPP
            </a>
            <Link to="/contacto" className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg border-2 text-white" style={{ borderColor: GOLD, color: GOLD }}>
              CONTACTAR <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
