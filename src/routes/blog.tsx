import { createFileRoute, Link } from "@tanstack/react-router";
import { useBlogPosts } from "@/hooks/useProducts";
import { ArrowRight, Clock, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/blog")({ component: Blog });

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const CATS = ["Todos", "Redes", "Segurança", "Cloud", "Infraestrutura", "Software"];

function Blog() {
  const { data: articles = [], isLoading } = useBlogPosts(24);
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");

  const filtered = articles.filter((a: any) => {
    const matchCat = cat === "Todos" || a.category === cat;
    const matchQ = !q || a.title.toLowerCase().includes(q.toLowerCase()) || (a.excerpt ?? "").toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div>
      {/* Header */}
      <section className="py-16 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D0E7A)` }}>
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }}>
          <svg width="100%" height="100%"><defs><pattern id="hx" width="70" height="60" patternUnits="userSpaceOnUse"><polygon points="35,3 65,18 65,42 35,57 5,42 5,18" fill="none" stroke="white" strokeWidth="0.8" /></pattern></defs><rect width="100%" height="100%" fill="url(#hx)" /></svg>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>3ADM INSIGHTS</div>
          <div className="w-12 h-1 mx-auto mb-5" style={{ background: GOLD }} />
          <h1 className="text-4xl font-black text-white uppercase mb-4">Blog Técnico</h1>
          <p className="text-white/60 max-w-xl mx-auto mb-8">Tutoriais, guias e novidades do mundo das redes, infraestrutura e tecnologia empresarial.</p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Pesquisar artigos..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-sm outline-none" />
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-white border-b sticky top-[70px] z-20">
        <div className="container mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${cat === c ? "text-white" : "hover:bg-purple-50"}`}
                style={cat === c ? { background: `linear-gradient(135deg, ${NAVY}, ${P})` } : { color: "#555" }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => <div key={i} className="bg-white rounded-2xl h-72 animate-pulse" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-semibold">Nenhum artigo encontrado.</p>
              <button onClick={() => { setCat("Todos"); setQ(""); }} className="mt-3 text-primary font-bold">Limpar filtros</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((a: any) => (
                <Link key={a.id} to="/blog/$slug" params={{ slug: a.slug }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-elevated transition-all">
                  <div className="aspect-video overflow-hidden bg-gray-100 relative">
                    <img src={a.image_url} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: GOLD, color: DARK }}>{a.category}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="font-black text-base mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">{a.title}</h2>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{a.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {a.read_time}</span>
                      <span className="text-xs font-black flex items-center gap-1" style={{ color: P }}>LER MAIS <ArrowRight className="w-3 h-3" /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
