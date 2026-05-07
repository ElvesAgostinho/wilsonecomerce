import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, MessageCircle, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { formatKz, whatsappLink } from "@/lib/format";
import { useFlashProducts, useFeaturedProducts, useCategories, useBrands, useBlogPosts } from "@/hooks/useProducts";

export const Route = createFileRoute("/")({ component: Home });

/* ── HERO SLIDES ── */
const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    label: "WILSON ECOMMERCE",
    title: "HÁ MAIS DE UMA DÉCADA DE TECNOLOGIA E INOVAÇÃO,",
    accent: "TRILHANDO JUNTOS O CAMINHO DO SUCESSO.",
    cta: "SABER MAIS",
    to: "/produtos",
  },
  {
    img: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=800&q=80",
    label: "SOLUÇÕES CORPORATIVAS",
    title: "INFRAESTRUTURA COMPLETA PARA A SUA EMPRESA",
    accent: "REDES, SERVIDORES, CCTV E MUITO MAIS.",
    cta: "SOLICITAR COTAÇÃO",
    to: "/b2b",
  },
  {
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80",
    label: "LOJAS FÍSICAS & ONLINE",
    title: "LOJAS MODERNAS E PRONTAS PARA SERVÍ-LO",
    accent: "LUANDA · BENGUELA · HUAMBO · TODO O PAÍS.",
    cta: "VER CATÁLOGO",
    to: "/produtos",
  },
];

/* ── BUSINESS UNITS ── */
const UNITS = [
  {
    slug: "corporate",
    label: "ÁREA DE NEGÓCIO",
    title: "WILSON CORPORATE",
    desc: "Desenvolvemos projectos à medida das necessidades do cliente. Implementamos soluções tecnológicas integradas e inovadoras de grande impacto. Os nossos profissionais são certificados e comprometidos.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
    img2: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=70",
    img3: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=70",
    img4: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=400&q=70",
    reverse: false,
  },
  {
    slug: "lojas",
    label: "LOJAS FÍSICAS E ONLINE",
    title: "LOJAS MODERNAS E PRONTAS PARA SERVÍ-LO",
    desc: "Somos uma marca que faz parte da vida dos angolanos há muito tempo e que vai continuar a fazer. A nossa rede de lojas e a diversidade infindável de produtos de qualidade está ao seu dispor.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80",
    img2: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=400&q=70",
    img3: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=70",
    img4: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=400&q=70",
    reverse: true,
  },
];

const PURPLE = "#3D3A8C";
const YELLOW = "#F5C400";
const DARK = "#1A1A2E";

/* ── HERO CAROUSEL ── */
function Hero() {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ background: PURPLE }} className="relative overflow-hidden">
      {/* decorative circles */}
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, white, transparent)" }} />
      <div className="absolute -left-16 bottom-0 w-64 h-64 rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, white, transparent)" }} />

      <div className="container mx-auto px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center min-h-[420px] relative z-10">
        {/* Image side */}
        <div className="relative">
          <div className="rounded-lg overflow-hidden shadow-2xl" style={{ border: `4px solid ${YELLOW}` }}>
            <img src={slide.img} alt={slide.title} className="w-full h-72 md:h-80 object-cover" />
          </div>
          {/* Yellow accent bar */}
          <div className="absolute -bottom-3 -left-3 w-24 h-3 rounded" style={{ background: YELLOW }} />
          <div className="absolute -top-3 -right-3 w-16 h-16 rounded-lg opacity-30" style={{ background: YELLOW }} />
        </div>

        {/* Text side */}
        <div key={idx} className="text-white animate-fade-up">
          <div className="text-xs font-bold tracking-widest mb-3 opacity-70 uppercase"
            style={{ color: YELLOW }}>{slide.label}</div>
          <div className="w-12 h-1 mb-4" style={{ background: YELLOW }} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-2 uppercase">
            {slide.title}
          </h1>
          <p className="text-xl font-bold mb-6 opacity-80 uppercase" style={{ color: YELLOW }}>
            {slide.accent}
          </p>
          <Link to={slide.to}
            className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded transition-all hover:scale-105"
            style={{ background: YELLOW, color: DARK }}>
            {slide.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        <button onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)}
            className="w-2 h-2 rounded-full transition-all"
            style={{ background: i === idx ? YELLOW : "rgba(255,255,255,0.4)", transform: i === idx ? "scale(1.4)" : "scale(1)" }} />
        ))}
        <button onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 48h1440V24C1200 48 960 0 720 24 480 48 240 0 0 24z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

/* ── BRAND UNITS CARDS ── */
function BrandUnits() {
  const units = [
    { name: "Wilson Corporate", sub: "Soluções Empresariais", color: "#3D3A8C", accent: "#6B67D4" },
    { name: "Wilson Energias", sub: "Energia Solar & UPS", color: "#2E7D32", accent: "#4CAF50" },
    { name: "Wilson Lojas", sub: "Retalho & Online", color: "#B8860B", accent: "#F5C400" },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {units.map((u) => (
            <Link key={u.name} to="/b2b"
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all hover:-translate-y-1 p-8 flex flex-col items-center text-center"
              style={{ background: `linear-gradient(135deg, ${u.color}, ${u.accent})` }}>
              {/* Dot pattern */}
              <div className="absolute inset-0 opacity-10 dots-pattern" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-black text-white">W</span>
                </div>
                <div className="text-white font-black text-xl mb-1">{u.name}</div>
                <div className="text-white/70 text-sm">{u.sub}</div>
                <div className="mt-4 w-8 h-0.5 mx-auto" style={{ background: YELLOW }} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ABOUT / MISSION ── */
function About() {
  return (
    <section style={{ background: PURPLE }} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 dots-pattern" />
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Quote card */}
        <div className="rounded-2xl p-8 text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}>
          <div className="text-4xl font-black mb-4" style={{ color: YELLOW }}>"</div>
          <blockquote className="text-lg italic font-semibold text-white/90 mb-6 leading-relaxed">
            "Através da aposta na excelência pretendemos continuar a ser a empresa de referência tecnológica em Angola."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2" style={{ borderColor: YELLOW }}>
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="CEO" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-black text-white">Wilson Ecommerce</div>
              <div className="text-sm opacity-60">CEO & Fundador</div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="text-white animate-fade-up">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: YELLOW }}>WILSON ECOMMERCE</div>
          <div className="w-12 h-1 mb-4" style={{ background: YELLOW }} />
          <h2 className="text-4xl md:text-5xl font-black uppercase leading-tight mb-6">
            NOVOS TEMPOS, UMA NOVA PROMESSA.{" "}
            <span style={{ color: YELLOW }}>A MESMA CONFIANÇA</span>
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-4">
            Construímos uma base sólida que nos permite olhar com confiança para o futuro.
            Com uma vasta equipa especializada, aliada a uma responsabilidade social e forte
            governança, a Wilson Ecommerce aposta na excelência e qualidade, trazendo ao
            mercado angolano produtos e serviços inovadores.
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-6">
            Contamos com presença física em Angola, nomeadamente Luanda, Benguela, Huíla, Huambo
            e expansão para todo o território nacional.
          </p>
          <Link to="/b2b"
            className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded transition-all hover:scale-105"
            style={{ background: YELLOW, color: DARK }}>
            SABER MAIS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── BUSINESS UNIT SECTION ── */
function UnitSection({ unit }: { unit: typeof UNITS[0] }) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Dot decoration */}
      <div className={`absolute top-8 ${unit.reverse ? "right-4" : "left-4"} w-24 h-24 opacity-20 dots-pattern`} />
      <div className="container mx-auto px-4">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${unit.reverse ? "lg:grid-flow-col-dense" : ""}`}>
          {/* Photo collage */}
          <div className={`relative ${unit.reverse ? "lg:order-2" : ""}`}>
            <div className="grid grid-cols-2 gap-3" style={{ height: "380px" }}>
              <div className="row-span-2 rounded-xl overflow-hidden">
                <img src={unit.img} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden">
                <img src={unit.img2} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl overflow-hidden">
                  <img src={unit.img3} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-xl overflow-hidden">
                  <img src={unit.img4} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            {/* Yellow accent */}
            <div className="absolute -bottom-2 -left-2 w-20 h-4 rounded" style={{ background: YELLOW }} />
          </div>

          {/* Text */}
          <div className={unit.reverse ? "lg:order-1" : ""}>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: PURPLE }}>{unit.label}</div>
            <div className="w-12 h-1 mb-4" style={{ background: YELLOW }} />
            <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight mb-5" style={{ color: DARK }}>{unit.title}</h2>
            <p className="leading-relaxed mb-6" style={{ color: "#555570", textAlign: "justify" }}>{unit.desc}</p>
            <Link to="/b2b"
              className="inline-flex items-center gap-2 font-black text-sm px-6 py-3 rounded transition-all hover:scale-105"
              style={{ background: YELLOW, color: DARK }}>
              SABER MAIS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── STATS ── */
function Stats() {
  const stats = [
    { n: "30+", l: "Anos de experiência" },
    { n: "500+", l: "Produtos em catálogo" },
    { n: "200+", l: "Empresas clientes" },
    { n: "11", l: "Marcas parceiras" },
  ];
  return (
    <section className="py-12" style={{ background: DARK }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-4xl md:text-5xl font-black mb-1" style={{ color: YELLOW }}>{s.n}</div>
              <div className="text-sm font-semibold text-white/60 uppercase tracking-wide">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FEATURED PRODUCTS ── */
function FeaturedProducts() {
  const { data: featured = [], isLoading } = useFeaturedProducts(8);
  return (
    <section className="py-16" style={{ background: "#F4F4F8" }}>
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: PURPLE }}>CATÁLOGO</div>
            <div className="w-12 h-1 mb-3" style={{ background: YELLOW }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>PRODUTOS EM DESTAQUE</h2>
          </div>
          <Link to="/produtos" className="text-sm font-black flex items-center gap-1 hover:underline" style={{ color: PURPLE }}>
            VER TODOS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isLoading
            ? [1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-white rounded-xl h-64 animate-pulse" />)
            : featured.map((p) => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </div>
    </section>
  );
}

/* ── BRANDS ── */
function BrandsSection() {
  const { data: brands = [] } = useBrands();
  return (
    <section className="py-14 bg-white border-t border-b" style={{ borderColor: "#E2E2EE" }}>
      <div className="container mx-auto px-4">
        <h3 className="text-center text-xs font-black tracking-widest uppercase mb-8" style={{ color: "#6B6B8A" }}>
          MARCAS PARCEIRAS OFICIAIS
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-4">
          {brands.map((b) => (
            <div key={b.slug} className="h-12 px-6 flex items-center justify-center rounded-lg border font-black text-sm hover:border-[#3D3A8C] hover:text-[#3D3A8C] transition-colors cursor-pointer"
              style={{ borderColor: "#E2E2EE", color: "#6B6B8A" }}>
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── BLOG ── */
function BlogSection() {
  const { data: articles = [] } = useBlogPosts(3);
  if (!articles.length) return null;
  return (
    <section className="py-16" style={{ background: "#F4F4F8" }}>
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: PURPLE }}>CONHECIMENTO</div>
            <div className="w-12 h-1 mb-3" style={{ background: YELLOW }} />
            <h2 className="text-3xl font-black uppercase" style={{ color: DARK }}>BLOG TÉCNICO</h2>
          </div>
          <Link to="/blog" className="text-sm font-black flex items-center gap-1 hover:underline" style={{ color: PURPLE }}>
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
                <div className="text-[11px] font-black uppercase tracking-wider mb-2" style={{ color: PURPLE }}>{a.category}</div>
                <h3 className="font-black text-base mb-2 line-clamp-2" style={{ color: DARK }}>{a.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{a.excerpt}</p>
                <div className="text-xs font-semibold" style={{ color: PURPLE }}>⏱ {a.read_time}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA WHATSAPP ── */
function CtaBanner() {
  return (
    <section className="py-16" style={{ background: PURPLE }}>
      <div className="container mx-auto px-4 text-center">
        <div className="absolute inset-0 opacity-5 dots-pattern pointer-events-none" />
        <div className="w-12 h-1 mx-auto mb-4" style={{ background: YELLOW }} />
        <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-4">
          PRONTO PARA COMEÇAR?
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8">
          Fale com a nossa equipa especializada e descubra as melhores soluções tecnológicas para a sua empresa.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={whatsappLink("Olá, gostaria de uma cotação.")} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg transition-all hover:scale-105"
            style={{ background: YELLOW, color: DARK }}>
            <MessageCircle className="w-5 h-5" /> FALAR NO WHATSAPP
          </a>
          <Link to="/produtos"
            className="inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg border-2 text-white transition-all hover:bg-white/10"
            style={{ borderColor: YELLOW, color: YELLOW }}>
            VER CATÁLOGO <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── CONTACTS STRIP ── */
function ContactsStrip() {
  return (
    <section className="py-8 bg-white border-t">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "📞", t: "Telefone", v: "+244 222 000 000" },
            { icon: "💬", t: "WhatsApp", v: "+244 923 000 000" },
            { icon: "📍", t: "Loja Principal", v: "Luanda, Angola" },
          ].map(c => (
            <div key={c.t} className="flex flex-col items-center gap-1">
              <div className="text-2xl">{c.icon}</div>
              <div className="text-xs font-black uppercase tracking-widest" style={{ color: "#6B6B8A" }}>{c.t}</div>
              <div className="font-black" style={{ color: PURPLE }}>{c.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── HOME PAGE ── */
function Home() {
  return (
    <div>
      <Hero />
      <BrandUnits />
      <About />
      {UNITS.map((u) => <UnitSection key={u.slug} unit={u} />)}
      <Stats />
      <FeaturedProducts />
      <BrandsSection />
      <BlogSection />
      <CtaBanner />
      <ContactsStrip />
    </div>
  );
}
