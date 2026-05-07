import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, MessageCircle, ChevronLeft, ChevronRight, Monitor, Wifi, Shield, Wrench, Package, Headphones } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { formatKz, whatsappLink } from "@/lib/format";
import { useFlashProducts, useFeaturedProducts, useCategories, useBrands, useBlogPosts } from "@/hooks/useProducts";

export const Route = createFileRoute("/")({ component: Home });

const P = "#6B21A8";
const PD = "#4A1080";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    tag: "3ADM — IMPULSIONANDO O SUCESSO TECNOLÓGICO",
    title: "SOLUÇÕES TECNOLÓGICAS PARA A SUA EMPRESA",
    sub: "COMÉRCIO E PRESTAÇÃO DE SERVIÇOS EM ANGOLA.",
    cta: "VER PRODUTOS", to: "/produtos",
  },
  {
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80",
    tag: "SERVIÇOS ESPECIALIZADOS",
    title: "INSTALAÇÃO, CONFIGURAÇÃO E SUPORTE TÉCNICO",
    sub: "EQUIPA CERTIFICADA PRONTA A SERVI-LO.",
    cta: "VER SERVIÇOS", to: "/servicos",
  },
  {
    img: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=900&q=80",
    tag: "SOLUÇÕES CORPORATIVAS",
    title: "INFRAESTRUTURA COMPLETA PARA EMPRESAS",
    sub: "REDES · SERVIDORES · CCTV · Wi-Fi · UPS",
    cta: "SOLICITAR COTAÇÃO", to: "/contacto",
  },
];

const SERVICES = [
  { Icon: Monitor, t: "Instalação & Configuração", d: "Instalação profissional de equipamentos de redes, CCTV e infraestrutura." },
  { Icon: Wifi, t: "Projectos Wi-Fi", d: "Dimensionamento e implementação de redes sem fios para empresas." },
  { Icon: Shield, t: "Segurança & CCTV", d: "Sistemas de videovigilância e controlo de acessos." },
  { Icon: Wrench, t: "Manutenção Técnica", d: "Contratos de manutenção preventiva e correctiva." },
  { Icon: Package, t: "Fornecimento de Equipamentos", d: "Venda de equipamentos originais das melhores marcas mundiais." },
  { Icon: Headphones, t: "Suporte Técnico", d: "Assistência remota e presencial, Segunda a Sábado." },
];

function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  const s = SLIDES[idx];
  return (
    <section style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${PD} 50%, ${P} 100%)` }} className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 dots-pattern" />
      <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle,white,transparent)" }} />
      <div className="container mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center min-h-[440px] relative z-10">
        <div className="relative order-2 md:order-1">
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: `4px solid ${GOLD}` }}>
            <img src={s.img} alt="" className="w-full h-72 md:h-80 object-cover" />
          </div>
          <div className="absolute -bottom-3 -left-3 w-24 h-3 rounded" style={{ background: GOLD }} />
          <div className="absolute -top-3 -right-3 w-12 h-12 rounded-xl opacity-40" style={{ background: GOLD }} />
        </div>
        <div key={idx} className="text-white order-1 md:order-2 animate-fade-up">
          <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>{s.tag}</div>
          <div className="w-12 h-1 mb-4" style={{ background: GOLD }} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-3 uppercase">{s.title}</h1>
          <p className="text-lg font-bold mb-7 opacity-75 uppercase" style={{ color: GOLD }}>{s.sub}</p>
          <Link to={s.to} className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg transition-all hover:scale-105"
            style={{ background: GOLD, color: DARK }}>
            {s.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
      {/* Controls */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        <button onClick={() => setIdx(i => (i - 1 + SLIDES.length) % SLIDES.length)}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white">
          <ChevronLeft className="w-4 h-4" />
        </button>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} className="w-2 h-2 rounded-full transition-all"
            style={{ background: i === idx ? GOLD : "rgba(255,255,255,0.4)", transform: i === idx ? "scale(1.4)" : "scale(1)" }} />
        ))}
        <button onClick={() => setIdx(i => (i + 1) % SLIDES.length)}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 48h1440V24C1200 48 960 0 720 24 480 48 240 0 0 24z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${NAVY}, ${PD})` }} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 dots-pattern" />
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Quote card */}
        <div className="rounded-2xl p-8 text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}>
          <div className="text-5xl font-black mb-3 leading-none" style={{ color: GOLD }}>"</div>
          <blockquote className="text-lg italic font-semibold text-white/90 mb-6 leading-relaxed">
            Oferecer soluções tecnológicas eficazes que impulsionem os resultados e a transformação digital dos nossos clientes.
          </blockquote>
          <div className="border-t border-white/10 pt-4">
            <div className="font-black text-white text-sm">Missão 3ADM</div>
            <div className="text-xs text-white/50 mt-1 uppercase tracking-widest">Fundada em Junho de 2018 · Luanda, Angola</div>
          </div>
          {/* Partners strip */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["HP", "Microsoft", "pfSense", "Sophos", "Zimbra", "OpenStack"].map(p => (
              <span key={p} className="text-[10px] font-black px-2 py-0.5 rounded"
                style={{ background: "rgba(245,196,0,0.15)", color: GOLD }}>{p}</span>
            ))}
          </div>
        </div>

        {/* Text */}
        <div className="text-white animate-fade-up">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: GOLD }}>SOBRE A 3ADM</div>
          <div className="w-12 h-1 mb-4" style={{ background: GOLD }} />
          <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight mb-5">
            NOVOS TEMPOS, UMA NOVA PROMESSA.{" "}
            <span style={{ color: GOLD }}>A MESMA CONFIANÇA</span>
          </h2>
          <p className="text-white/75 leading-relaxed mb-4">
            Fundada em <strong className="text-white">junho de 2018</strong>, a 3ADM tem como objetivo a comercialização
            e prestação de serviços especializados em TI. Apesar de jovem, contamos com uma equipa técnica
            altamente qualificada com ampla experiência em infraestrutura de TI, segurança da informação,
            CCTV, servidores Windows & Linux, desenvolvimento de software e computação em nuvem privada.
          </p>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            Actuamos de forma flexível, adaptando os nossos serviços às necessidades específicas de cada cliente.
            Localizados na <strong className="text-white/80">Centralidade do Sequele, Bloco 6</strong>, Luanda — atendemos das 08:00 às 17:00.
          </p>
          <Link to="/sobre" className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg transition-all hover:scale-105"
            style={{ background: GOLD, color: DARK }}>
            SABER MAIS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>O QUE FAZEMOS</div>
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>OS NOSSOS SERVIÇOS</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {SERVICES.map(({ Icon, t, d }) => (
            <Link to="/servicos" key={t}
              className="group p-6 rounded-2xl border hover:shadow-elevated transition-all hover:-translate-y-1 flex flex-col gap-3"
              style={{ borderColor: "#E5E0F0" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors group-hover:scale-110"
                style={{ background: "#F0EDF8" }}>
                <Icon className="w-6 h-6" style={{ color: P }} />
              </div>
              <div className="font-black text-sm" style={{ color: DARK }}>{t}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{d}</div>
              <div className="text-xs font-black mt-auto flex items-center gap-1" style={{ color: P }}>
                SABER MAIS <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/servicos" className="inline-flex items-center gap-2 font-black text-sm px-8 py-3.5 rounded-lg text-white transition-all hover:opacity-90"
            style={{ background: P }}>
            VER TODOS OS SERVIÇOS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const { data: featured = [], isLoading } = useFeaturedProducts(8);
  return (
    <section className="py-16" style={{ background: "#F5F3FF" }}>
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>CATÁLOGO</div>
            <div className="w-12 h-1 mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>PRODUTOS EM DESTAQUE</h2>
          </div>
          <Link to="/produtos" className="text-sm font-black flex items-center gap-1 hover:underline" style={{ color: P }}>
            VER TODOS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isLoading
            ? [1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-white rounded-xl h-64 animate-pulse" />)
            : featured.map(p => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </div>
    </section>
  );
}

function BrandsSection() {
  const { data: brands = [] } = useBrands();
  return (
    <section className="py-14 bg-white border-t border-b" style={{ borderColor: "#E5E0F0" }}>
      <div className="container mx-auto px-4">
        <h3 className="text-center text-xs font-black tracking-widest uppercase mb-8" style={{ color: "#6D6284" }}>MARCAS PARCEIRAS OFICIAIS</h3>
        <div className="flex flex-wrap justify-center items-center gap-3">
          {brands.map(b => (
            <div key={b.slug} className="h-11 px-5 flex items-center justify-center rounded-lg border font-black text-sm transition-colors cursor-pointer hover:border-[#6B21A8] hover:text-[#6B21A8]"
              style={{ borderColor: "#E5E0F0", color: "#6D6284" }}>
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const { data: articles = [] } = useBlogPosts(3);
  if (!articles.length) return null;
  return (
    <section className="py-16" style={{ background: "#F5F3FF" }}>
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>CONHECIMENTO</div>
            <div className="w-12 h-1 mb-3" style={{ background: GOLD }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>BLOG TÉCNICO</h2>
          </div>
          <Link to="/blog" className="text-sm font-black flex items-center gap-1 hover:underline" style={{ color: P }}>
            VER TODOS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {articles.map((a: any) => (
            <article key={a.id} className="bg-white rounded-xl overflow-hidden hover:shadow-elevated transition-shadow group">
              <div className="aspect-video overflow-hidden">
                <img src={a.image_url} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="text-[11px] font-black uppercase tracking-wider mb-2" style={{ color: P }}>{a.category}</div>
                <h3 className="font-black text-base mb-2 line-clamp-2" style={{ color: DARK }}>{a.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{a.excerpt}</p>
                <div className="text-xs font-semibold" style={{ color: P }}>⏱ {a.read_time}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-14" style={{ background: DARK }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: "10+", l: "Anos de Experiência" },
            { n: "500+", l: "Produtos em Catálogo" },
            { n: "200+", l: "Clientes Satisfeitos" },
            { n: "11", l: "Marcas Parceiras" },
          ].map(s => (
            <div key={s.l}>
              <div className="text-4xl md:text-5xl font-black mb-1" style={{ color: GOLD }}>{s.n}</div>
              <div className="text-xs font-bold text-white/50 uppercase tracking-wide">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${P}, ${PD})` }} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 dots-pattern" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
        <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-4">PRONTO PARA COMEÇAR?</h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8">
          Fale com a nossa equipa especializada. Atendemos de Segunda a Sábado, das 08:00 às 17:00.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={whatsappLink("Olá 3ADM, gostaria de uma cotação.")} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg transition-all hover:scale-105"
            style={{ background: GOLD, color: DARK }}>
            <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
          </a>
          <Link to="/contacto"
            className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg border-2 text-white transition-all hover:bg-white/10"
            style={{ borderColor: GOLD, color: GOLD }}>
            CONTACTAR <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-6 text-white/50 text-sm">
          📞 (+244) 950 612 310 &nbsp;·&nbsp; ✉️ comercial@3adm.co.ao &nbsp;·&nbsp; 📍 Centralidade do Sequele, Bloco 6
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <FeaturedProducts />
      <BrandsSection />
      <Stats />
      <BlogSection />
      <CtaBanner />
    </div>
  );
}
