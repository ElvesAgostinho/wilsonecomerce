import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Monitor, Wifi, Shield, Wrench, Package, Headphones, CheckCircle2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export const Route = createFileRoute("/servicos")({ component: Servicos });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

const SERVICES = [
  {
    Icon: Package,
    title: "Fornecimento de Equipamentos",
    desc: "Fornecemos equipamentos originais das melhores marcas mundiais — Cisco, Ubiquiti, Dell, HP, Hikvision, TP-Link, Mikrotik e muito mais. Todos os produtos são acompanhados de garantia oficial.",
    features: ["Marcas certificadas", "Garantia oficial", "Entrega rápida em Luanda", "Factura com NIF"],
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80",
  },
  {
    Icon: Monitor,
    title: "Instalação & Configuração",
    desc: "A nossa equipa técnica certificada realiza a instalação e configuração de todos os equipamentos fornecidos, garantindo o correcto funcionamento desde o primeiro dia.",
    features: ["Técnicos certificados", "Instalação no local", "Testes de funcionamento", "Documentação entregue"],
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=700&q=80",
  },
  {
    Icon: Wifi,
    title: "Projectos Wi-Fi Corporativo",
    desc: "Dimensionamos, instalamos e configuramos redes Wi-Fi de alta performance para escritórios, hotéis, condomínios e espaços industriais.",
    features: ["Survey de cobertura", "Access points Ubiquiti/Cisco", "Gestão centralizada", "Suporte pós-instalação"],
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
  },
  {
    Icon: Shield,
    title: "CCTV & Segurança Electrónica",
    desc: "Sistemas completos de videovigilância IP, controlo de acessos e alarmes para proteger as instalações da sua empresa.",
    features: ["Câmeras IP 4K", "Armazenamento NVR/Cloud", "Acesso remoto via App", "Manutenção incluída"],
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=700&q=80",
  },
  {
    Icon: Wrench,
    title: "Manutenção Técnica",
    desc: "Contratos de manutenção preventiva e correctiva para garantir a disponibilidade máxima da sua infraestrutura tecnológica.",
    features: ["Visitas periódicas", "Suporte prioritário", "Relatórios mensais", "SLA garantido"],
    img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=700&q=80",
  },
  {
    Icon: Headphones,
    title: "Suporte Técnico Remoto e Presencial",
    desc: "Equipa de suporte disponível de Segunda a Sábado para resolver qualquer problema técnico de forma rápida e eficiente.",
    features: ["Suporte remoto imediato", "Visitas técnicas", "Diagnóstico gratuito", "Seg–Sáb 08:00–17:00"],
    img: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=700&q=80",
  },
];

function Servicos() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} className="relative overflow-hidden py-16">
        <div className="absolute inset-0 opacity-10 dots-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: GOLD }}>3ADM</div>
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-4">OS NOSSOS SERVIÇOS</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Oferecemos soluções tecnológicas completas — do fornecimento de equipamentos à instalação, configuração e suporte contínuo.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40h1440V20C1200 40 960 0 720 20 480 40 240 0 0 20z" fill="white" /></svg>
        </div>
      </section>

      {/* Services */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4 space-y-16">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}`}>
              <div className={`relative ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img src={s.img} alt={s.title} className="w-full h-64 md:h-72 object-cover" />
                </div>
                <div className="absolute -bottom-3 -left-3 w-20 h-3 rounded" style={{ background: GOLD }} />
              </div>
              <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#F0EDF8" }}>
                  <s.Icon className="w-6 h-6" style={{ color: P }} />
                </div>
                <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>SERVIÇO</div>
                <div className="w-10 h-1 mb-3" style={{ background: GOLD }} />
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-4" style={{ color: DARK }}>{s.title}</h2>
                <p className="text-gray-500 leading-relaxed mb-5">{s.desc}</p>
                <ul className="space-y-2 mb-6">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm font-semibold" style={{ color: DARK }}>
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: P }} /> {f}
                    </li>
                  ))}
                </ul>
                <a href={whatsappLink(`Olá 3ADM, tenho interesse no serviço: ${s.title}`)} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded-lg text-white hover:opacity-90 transition-all"
                  style={{ background: P }}>
                  <MessageCircle className="w-4 h-4" /> SOLICITAR ESTE SERVIÇO
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: `linear-gradient(135deg, ${P}, #4A1080)` }} className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h2 className="text-3xl font-black uppercase text-white mb-4">SOLICITE UMA PROPOSTA PERSONALIZADA</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">A nossa equipa está pronta para analisar as necessidades da sua empresa e apresentar a solução ideal.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={whatsappLink("Olá 3ADM, gostaria de uma proposta de serviços.")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg" style={{ background: GOLD, color: DARK }}>
              <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
            </a>
            <Link to="/contacto"
              className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg border-2 text-white"
              style={{ borderColor: GOLD, color: GOLD }}>
              FORMULÁRIO DE CONTACTO <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
