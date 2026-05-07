import { createFileRoute } from "@tanstack/react-router";
import { useBlogPosts } from "@/hooks/useProducts";

export const Route = createFileRoute("/blog")({ component: Blog });

function Blog() {
  const { data: articles = [], isLoading } = useBlogPosts(9);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">Blog técnico</h1>
      <p className="text-muted-foreground mb-8">Tutoriais, guias e novidades do mundo das redes e infraestrutura.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {isLoading
          ? [1, 2, 3, 4, 5, 6].map(i => <div key={i} className="bg-card border rounded-xl h-64 animate-pulse" />)
          : articles.map((a: any) => (
            <article key={a.id} className="bg-card border rounded-xl overflow-hidden hover:shadow-elevated transition-shadow">
              <div className="aspect-video overflow-hidden bg-secondary">
                <img src={a.image_url} alt={a.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold text-primary uppercase">{a.category}</span>
                <h2 className="font-bold text-lg mt-1 mb-2">{a.title}</h2>
                <p className="text-sm text-muted-foreground line-clamp-2">{a.excerpt}</p>
                <div className="text-xs text-muted-foreground mt-3">⏱ {a.read_time} · Por equipa Wilson Store</div>
              </div>
            </article>
          ))
        }
      </div>
    </div>
  );
}
