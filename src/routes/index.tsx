import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Truck, ShieldCheck, Headphones, CreditCard, RotateCcw, Zap, ArrowRight, MessageCircle, Network, Wifi, Server, Cctv, Cable, Laptop, Printer, BatteryCharging, Cpu, Wrench } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { formatKz, whatsappLink } from "@/lib/format";
import { useFlashProducts, useFeaturedProducts, useCategories, useBrands, useBlogPosts } from "@/hooks/useProducts";

export const Route = createFileRoute("/")({ component: Home });

const iconMap: Record<string, any> = { Network, Wifi, Server, Cctv, Cable, Laptop, Printer, BatteryCharging, Cpu, Wrench };

const TESTIMONIALS = [
  { name: "João Silva", role: "IT Manager · Sonangol", text: "Excelente serviço e entrega rápida em Luanda. Equipamentos originais e suporte técnico de primeira.", initials: "JS" },
  { name: "Maria Pereira", role: "CTO · Banco BFA", text: "Compramos toda a infraestrutura de rede. Profissionalismo e preços competitivos.", initials: "MP" },
  { name: "Carlos Domingos", role: "CEO · Angola Telecom Solutions", text: "Parceiros há 3 anos. Sempre cumprem prazos e a equipa técnica é muito competente.", initials: "CD" },
];

function Countdown() {
  const [time, setTime] = useState({ h: 5, m: 42, s: 18 });
  useEffect(() => {
    const i = setInterval(() => setTime((t) => {
      let { h, m, s } = t;
      s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) h = 23;
      return { h, m, s };
    }), 1000);
    return () => clearInterval(i);
  }, []);
  const fmt = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex gap-1.5 items-center font-mono text-sm font-bold">
      {[time.h, time.m, time.s].map((n, i) => (
        <span key={i} className="bg-foreground text-background rounded px-2 py-1 min-w-[2rem] text-center">{fmt(n)}</span>
      ))}
    </div>
  );
}

function Home() {
  const { data: flash = [], isLoading: flashLoading } = useFlashProducts();
  const { data: featured = [], isLoading: featuredLoading } = useFeaturedProducts(8);
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();
  const { data: articles = [] } = useBlogPosts(3);

  const heroProducts = featured.slice(0, 3);

  return (
    <div>
      {/* Trust bar */}
      <div className="bg-secondary border-b">
        <div className="container mx-auto px-4 py-3 grid grid-cols-2 md:grid-cols-5 gap-3 text-xs sm:text-sm">
          {[
            { i: Truck, t: "Entrega rápida", s: "Luanda 24-48h" },
            { i: ShieldCheck, t: "Garantia oficial", s: "Marcas autorizadas" },
            { i: Headphones, t: "Suporte técnico", s: "Seg-Sáb 8h-18h" },
            { i: CreditCard, t: "Pagamento seguro", s: "Multicaixa, BFA, BAI" },
            { i: RotateCcw, t: "Devolução fácil", s: "Até 15 dias" },
          ].map((x, i) => (
            <div key={i} className="flex items-center gap-2">
              <x.i className="w-5 h-5 text-primary shrink-0" />
              <div><div className="font-semibold leading-tight">{x.t}</div><div className="text-muted-foreground text-[11px]">{x.s}</div></div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="container mx-auto px-4 py-6 grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-gradient-primary text-primary-foreground p-8 md:p-12 min-h-[340px] flex flex-col justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white, transparent 50%)" }} />
          <div className="relative max-w-lg">
            <span className="inline-block bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-4">A REFERÊNCIA EM ANGOLA</span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-3">Infraestrutura de TI para a sua empresa</h1>
            <p className="text-white/90 mb-6 text-base md:text-lg">Switches, servidores, CCTV, Wi-Fi e muito mais. Marcas oficiais com instalação e suporte em Luanda.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/produtos" className="bg-white text-primary font-semibold px-5 py-3 rounded-lg hover:bg-secondary transition-colors flex items-center gap-2">Ver catálogo <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/b2b" className="bg-foreground/30 backdrop-blur border border-white/30 text-white font-semibold px-5 py-3 rounded-lg hover:bg-foreground/40">Solicitar cotação</Link>
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          {featuredLoading
            ? [1,2,3].map(i => <div key={i} className="bg-card border rounded-2xl p-4 h-24 animate-pulse" />)
            : heroProducts.map((p) => (
              <Link key={p.id} to="/produto/$id" params={{ id: p.id }} className="bg-card border rounded-2xl p-4 flex gap-4 hover:shadow-elevated transition-shadow">
                <img src={p.main_image ?? ""} alt={p.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-primary">{((p as any).brands?.name ?? "").toUpperCase()}</div>
                  <div className="text-sm font-medium line-clamp-2">{p.name}</div>
                  <div className="text-base font-bold text-primary mt-1">{formatKz(p.price)}</div>
                </div>
              </Link>
            ))
          }
        </div>
      </section>

      {/* Category chips */}
      <section className="container mx-auto px-4 py-2">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          <Link to="/produtos" className="shrink-0 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">Todos</Link>
          {categories.map((c) => {
            const Icon = iconMap[c.icon ?? ""] ?? Network;
            return (
              <Link key={c.slug} to="/produtos" className="shrink-0 px-4 py-2 rounded-full bg-card border text-sm font-medium hover:border-primary hover:text-primary flex items-center gap-1.5">
                <Icon className="w-4 h-4" /> {c.name}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flash deals */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-gradient-flash border border-flash/30 rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-flash text-white flex items-center justify-center"><Zap className="w-5 h-5" /></div>
              <div>
                <h2 className="text-xl font-extrabold">Ofertas Relâmpago</h2>
                <p className="text-xs text-muted-foreground">Acaba em:</p>
              </div>
              <Countdown />
            </div>
            <Link to="/produtos" className="text-sm font-semibold text-primary hover:underline">Ver todas →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {flashLoading
              ? [1,2,3,4].map(i => <div key={i} className="bg-card border rounded-xl h-64 animate-pulse" />)
              : flash.map((p) => <ProductCard key={p.id} product={p} />)
            }
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-extrabold">Produtos em destaque</h2>
          <Link to="/produtos" className="text-sm font-semibold text-primary hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {featuredLoading
            ? [1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-card border rounded-xl h-64 animate-pulse" />)
            : featured.map((p) => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </section>

      {/* Brands */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-center text-sm font-semibold text-muted-foreground tracking-widest uppercase mb-6">Marcas parceiras oficiais</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
          {brands.map((b) => (
            <Link key={b.slug} to="/marcas" className="aspect-[3/2] flex items-center justify-center bg-card border rounded-xl hover:border-primary hover:text-primary text-sm font-bold transition-colors">
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* B2B banner */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-gradient-dark text-dark-foreground rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-primary/20 text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold mb-3">EMPRESAS · B2B</span>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3">Soluções para empresas e projetos em Angola</h2>
            <p className="text-dark-foreground/70 mb-5">Descontos por volume, projetos completos chave-na-mão, fatura com NIF e instalação incluída. Resposta garantida em 24h.</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Descontos por volume", "Fatura com NIF", "Instalação incluída", "Resposta em 24h"].map((p) => (
                <span key={p} className="text-xs px-3 py-1.5 rounded-full bg-white/10 border border-white/10">{p}</span>
              ))}
            </div>
            <a href={whatsappLink("Olá, gostaria de uma cotação empresarial.")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp text-white font-semibold px-5 py-3 rounded-lg hover:opacity-90">
              <MessageCircle className="w-5 h-5" /> Falar com especialista
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{ n: "+500", l: "Produtos" }, { n: "+200", l: "Empresas clientes" }, { n: "11", l: "Marcas parceiras" }, { n: "48h", l: "Entrega Luanda" }].map((s) => (
              <div key={s.l} className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-primary-foreground">{s.n}</div>
                <div className="text-xs text-dark-foreground/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-extrabold">Blog técnico</h2>
          <Link to="/blog" className="text-sm font-semibold text-primary hover:underline">Ver todos →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {articles.map((a: any) => (
            <Link to="/blog" key={a.id} className="bg-card border rounded-xl overflow-hidden hover:shadow-elevated transition-shadow">
              <div className="aspect-video overflow-hidden bg-secondary">
                <img src={a.image_url} alt={a.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold text-primary uppercase">{a.category}</span>
                <h3 className="font-semibold mt-1 line-clamp-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{a.excerpt}</p>
                <div className="text-xs text-muted-foreground mt-3">⏱ {a.read_time} de leitura</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-center mb-8">O que dizem os nossos clientes</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-card border rounded-xl p-6">
                <div className="flex text-warning mb-3">{"★★★★★"}</div>
                <p className="text-sm mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">{t.initials}</div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment methods */}
      <section className="container mx-auto px-4 py-10">
        <h3 className="text-center text-sm font-semibold text-muted-foreground tracking-widest uppercase mb-4">Métodos de pagamento aceites</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {["Multicaixa Express", "Transferência BFA", "Transferência BAI", "Transferência BIC", "TPA na entrega", "Dinheiro na entrega", "Cheque (empresas)"].map((m) => (
            <span key={m} className="px-4 py-2 rounded-full bg-card border text-sm font-medium">{m}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
