import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCarousel } from "@/components/ProductCarousel";
import { whatsappLink } from "@/lib/format";
import { useFlashProducts, useFeaturedProducts, useBrands, useBlogPosts, useNewProducts } from "@/hooks/useProducts";

export const Route = createFileRoute("/")({ component: Home });

const P = "#6B21A8";
const PD = "#4A1080";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

/* ── HERO SLIDES ── */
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
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    tag: "SOLUÇÕES CORPORATIVAS",
    title: "INFRAESTRUTURA COMPLETA PARA EMPRESAS",
    sub: "REDES · SERVIDORES · CCTV · Wi-Fi · UPS",
    cta: "SOLICITAR COTAÇÃO", to: "/contacto",
  },
];

/* ── 3 ÁREAS DE NEGÓCIO ── */
const AREAS = [
  {
    title: "ÁREAS DE NEGÓCIO",
    desc: "Fornecemos equipamentos originais HP, Microsoft, Cisco, Ubiquiti e muito mais. Soluções completas de infraestrutura TI para empresas de todos os sectores.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
    img2: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=70",
    img3: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=400&q=70",
    img4: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=70",
    cta: "VER SERVIÇOS", to: "/servicos",
    reverse: false,
  },
  {
    title: "SOBRE NÓS",
    desc: "Fundada em junho de 2018, a 3ADM conta com uma equipa técnica altamente qualificada em infraestrutura TI, segurança da informação, CCTV, servidores, desenvolvimento de software e computação em nuvem privada.",
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=700&q=80",
    img2: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=400&q=70",
    img3: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=70",
    img4: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=70",
    cta: "SABER MAIS", to: "/sobre",
    reverse: true,
  },
  {
    title: "CONTACTOS",
    desc: "Estamos localizados na Centralidade do Sequele, Bloco 6, Luanda. Atendemos de Segunda a Sábado das 08:00 às 17:00. Fale connosco pelo telefone, email ou WhatsApp.",
    img: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=700&q=80",
    img2: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=70",
    img3: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=70",
    img4: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=400&q=70",
    cta: "CONTACTAR", to: "/contacto",
    reverse: false,
  },
];

/* ── HERO ── */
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
      <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle,white,transparent)" }} />
      <div className="container mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center min-h-[440px] relative z-10">
        <div className="relative order-2 md:order-1">
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: `4px solid ${GOLD}` }}>
            <img src={s.img} alt="" className="w-full h-72 md:h-80 object-cover" />
          </div>
          <div className="absolute -bottom-3 -left-3 w-24 h-3 rounded" style={{ background: GOLD }} />
          <div className="absolute -top-3 -right-3 w-12 h-12 rounded-xl opacity-30" style={{ background: GOLD }} />
        </div>
        <div key={idx} className="text-white order-1 md:order-2 animate-fade-up">
          <div className="text-[11px] font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>{s.tag}</div>
          <div className="w-14 h-1 mb-4" style={{ background: GOLD }} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-3 uppercase">{s.title}</h1>
          <p className="text-lg font-bold mb-7 opacity-75 uppercase" style={{ color: GOLD }}>{s.sub}</p>
          <Link to={s.to}
            className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg transition-all hover:scale-105"
            style={{ background: GOLD, color: DARK }}>
            {s.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
      {/* Slide controls */}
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

/* ── PRODUTOS EM DESTAQUE (SISTEC carousel style) ── */
function FeaturedSection() {
  const { data: featured = [], isLoading: l1 } = useFeaturedProducts(12);
  const { data: newProds = [], isLoading: l2 } = useNewProducts(12);

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-6">
        {/* Featured */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black uppercase" style={{ color: DARK }}>Produtos em Destaque</h2>
              <Link to="/produtos" className="text-sm font-semibold hover:underline mt-1 block" style={{ color: P }}>
                Encontre todos os produtos em destaque.
              </Link>
            </div>
          </div>
          <ProductCarousel products={featured} isLoading={l1} />
        </div>

        {/* Novidades */}
        <div className="border-t pt-12" style={{ borderColor: "#E5E0F0" }}>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black uppercase" style={{ color: DARK }}>Novidades</h2>
              <Link to="/produtos" className="text-sm font-semibold hover:underline mt-1 block" style={{ color: P }}>
                Ver todos os novos produtos.
              </Link>
            </div>
          </div>
          <ProductCarousel products={newProds.length ? newProds : featured.slice(4)} isLoading={l2 && l1} />
        </div>
      </div>
    </section>
  );
}

/* ── 3 ÁREAS (SISTEC alternating layout) ── */
function PhotoCollage({ imgs }: { imgs: string[] }) {
  return (
    <div className="relative" style={{ height: 380 }}>
      <div className="grid grid-cols-2 gap-3 h-full">
        <div className="row-span-2 rounded-2xl overflow-hidden shadow-card">
          <img src={imgs[0]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-card">
          <img src={imgs[1]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl overflow-hidden">
            <img src={imgs[2]} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden">
            <img src={imgs[3]} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 -left-3 w-20 h-3 rounded-full" style={{ background: GOLD }} />
    </div>
  );
}

function AreaSection({ area, idx }: { area: typeof AREAS[0]; idx: number }) {
  const isReverse = area.reverse;
  return (
    <section className={`py-20 ${idx % 2 === 0 ? "bg-white" : ""}`}
      style={idx % 2 !== 0 ? { background: "#F5F3FF" } : {}}>
      <div className="absolute w-24 h-24 opacity-15 dots-pattern" style={{ [isReverse ? "right" : "left"]: "8px", top: "8px" }} />
      <div className="container mx-auto px-4">
        <div className={`grid lg:grid-cols-2 gap-14 items-center ${isReverse ? "lg:grid-flow-col-dense" : ""}`}>
          <div className={isReverse ? "lg:order-2" : ""}>
            <PhotoCollage imgs={[area.img, area.img2, area.img3, area.img4]} />
          </div>
          <div className={isReverse ? "lg:order-1" : ""}>
            <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>3ADM</div>
            <div className="w-14 h-1 mb-5" style={{ background: GOLD }} />
            <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight mb-5" style={{ color: DARK }}>
              {area.title}
            </h2>
            <p className="leading-relaxed mb-6" style={{ color: "#555570", textAlign: "justify" }}>{area.desc}</p>
            {area.to === "/contacto" && (
              <div className="space-y-2 mb-6 text-sm" style={{ color: "#555570" }}>
                <div>📞 <strong>(+244) 950 612 310</strong></div>
                <div>✉️ <strong>comercial@3adm.co.ao</strong></div>
                <div>📍 <strong>Centralidade do Sequele, Bloco 6, Luanda</strong></div>
                <div>🕐 <strong>08:00 – 17:00 · Segunda a Sábado</strong></div>
              </div>
            )}
            {area.to === "/sobre" && (
              <div className="flex flex-wrap gap-2 mb-6">
                {["HP", "Microsoft", "pfSense", "Sophos", "Zimbra", "OpenStack", "Dolibarr"].map(p => (
                  <span key={p} className="px-3 py-1 rounded-lg text-xs font-black border"
                    style={{ borderColor: P, color: P }}>{p}</span>
                ))}
              </div>
            )}
            <Link to={area.to}
              className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-lg transition-all hover:scale-105"
              style={{ background: GOLD, color: DARK }}>
              {area.cta} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── BRANDS ── */
function BrandsSection() {
  const { data: brands = [] } = useBrands();
  if (!brands.length) return null;
  return (
    <section className="py-12 bg-white border-t border-b" style={{ borderColor: "#E5E0F0" }}>
      <div className="container mx-auto px-4">
        <h3 className="text-center text-xs font-black tracking-widest uppercase mb-6" style={{ color: "#9D8FBB" }}>MARCAS PARCEIRAS OFICIAIS</h3>
        <div className="flex flex-wrap justify-center items-center gap-3">
          {brands.map(b => (
            <div key={b.slug} className="h-10 px-5 flex items-center justify-center rounded-lg border font-black text-sm cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-card"
              style={{ borderColor: "#E5E0F0", color: "#555570" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = P; (e.currentTarget as HTMLElement).style.color = P; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E0F0"; (e.currentTarget as HTMLElement).style.color = "#555570"; }}>
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── STATS ── */
function Stats() {
  return (
    <section className="py-14" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D2890)` }}>
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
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
    </section>
  );
}

/* ── BLOG ── */
function BlogSection() {
  const { data: articles = [] } = useBlogPosts(3);
  if (!articles.length) return null;
  return (
    <section className="py-16 bg-white">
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
            <article key={a.id} className="bg-white rounded-2xl overflow-hidden border hover:shadow-elevated transition-shadow group"
              style={{ borderColor: "#E5E0F0" }}>
              <div className="aspect-video overflow-hidden">
                <img src={a.image_url} alt={a.title} loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="text-[11px] font-black uppercase tracking-wider mb-2" style={{ color: P }}>{a.category}</div>
                <h3 className="font-black text-base mb-2 line-clamp-2" style={{ color: DARK }}>{a.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-3">{a.excerpt}</p>
                <div className="text-xs font-semibold" style={{ color: P }}>⏱ {a.read_time}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA ── */
function CtaBanner() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${P}, ${PD})` }} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 dots-pattern" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
        <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-3">PRONTO PARA COMEÇAR?</h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8">
          Fale com a nossa equipa. Atendemos de Segunda a Sábado, das 08:00 às 17:00.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={whatsappLink("Olá 3ADM, gostaria de uma cotação.")} target="_blank" rel="noreferrer"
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
        <div className="mt-5 text-white/40 text-sm">
          📞 (+244) 950 612 310 · ✉️ comercial@3adm.co.ao · 📍 Centralidade do Sequele, Bloco 6
        </div>
      </div>
    </section>
  );
}

/* ── HOME ── */
function Home() {
  return (
    <div>
      <Hero />
      <FeaturedSection />
      <BrandsSection />
      {AREAS.map((area, i) => <AreaSection key={area.title} area={area} idx={i} />)}
      <Stats />
      <BlogSection />
      <CtaBanner />
    </div>
  );
}
