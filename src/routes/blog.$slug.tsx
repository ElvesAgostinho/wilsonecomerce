import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, Tag } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({ component: BlogPost });

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E";

function BlogPost() {
  const { slug } = Route.useParams();

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!slug,
  });

  const { data: related = [] } = useQuery({
    queryKey: ["blog-related", post?.category],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id,slug,title,excerpt,image_url,category,read_time")
        .eq("is_published", true)
        .eq("category", post!.category)
        .neq("slug", slug)
        .limit(3);
      return data ?? [];
    },
    enabled: !!post?.category,
  });

  if (isLoading) return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
    </div>
  );

  if (!post) return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold mb-4">Artigo não encontrado</h1>
      <Link to="/blog" className="text-primary font-semibold">← Voltar ao Blog</Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden" style={{ background: `linear-gradient(135deg, #1A1F6E, #2D0E7A)` }}>
        {post.image_url && (
          <img src={post.image_url} alt={post.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />
        )}
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 pb-10">
            <Link to="/blog" className="inline-flex items-center gap-2 text-white/70 text-sm mb-4 hover:text-white">
              <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
            </Link>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3" style={{ background: GOLD, color: DARK }}>
              {post.category}
            </span>
            <h1 className="text-white text-2xl md:text-4xl font-black leading-tight max-w-3xl">{post.title}</h1>
            <div className="flex items-center gap-4 mt-4 text-white/60 text-sm">
              {post.read_time && <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.read_time}</span>}
              <span>{new Date(post.created_at).toLocaleDateString("pt-PT")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12 max-w-6xl mx-auto">
          <article>
            {post.excerpt && (
              <p className="text-lg text-gray-600 leading-relaxed mb-8 pb-8 border-b font-medium">{post.excerpt}</p>
            )}
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
              {post.body || "Conteúdo em breve."}
            </div>
            {post.tags?.length > 0 && (
              <div className="mt-10 pt-6 border-t flex flex-wrap gap-2">
                <Tag className="w-4 h-4 text-gray-400 mt-0.5" />
                {post.tags.map((t: string) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "#F5F0FF", color: P }}>{t}</span>
                ))}
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-black text-sm uppercase tracking-widest mb-4" style={{ color: P }}>Partilhar</h3>
              <div className="flex gap-3">
                {[["WhatsApp", `https://wa.me/?text=${encodeURIComponent(post.title + " " + window.location.href)}`],
                  ["LinkedIn", `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    className="flex-1 text-center py-2 rounded-lg text-sm font-bold border hover:border-primary hover:text-primary transition-colors">
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div>
                <h3 className="font-black text-sm uppercase tracking-widest mb-4" style={{ color: P }}>Artigos Relacionados</h3>
                <div className="space-y-4">
                  {related.map((r: any) => (
                    <Link key={r.id} to="/blog/$slug" params={{ slug: r.slug }} className="flex gap-3 group">
                      <img src={r.image_url} alt={r.title} className="w-16 h-16 object-cover rounded-lg shrink-0" />
                      <div>
                        <div className="text-xs font-bold mb-1" style={{ color: P }}>{r.category}</div>
                        <div className="text-sm font-semibold group-hover:underline line-clamp-2">{r.title}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
