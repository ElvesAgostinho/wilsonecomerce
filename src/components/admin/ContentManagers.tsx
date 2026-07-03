/**
 * 3ADM Admin — Content Managers (Blog, Highlights, Promotions, Categories)
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Save, Loader2, ToggleLeft, ToggleRight, Video } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { VideoUploader } from "./VideoUploader";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

/* ─────────────────────────────── GENERIC MODAL ─────── */
function Modal({ title, onClose, children }: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black">{title}</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────── BLOG MANAGER ──────── */
async function getBlogAdmin() {
  const { data, error } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

async function upsertBlog(form: any) {
  const payload = { title: form.title, slug: form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""), excerpt: form.excerpt, body: form.body, image_url: form.image_url, video_url: form.video_url || null, category: form.category, read_time: form.read_time, is_published: form.is_published, is_featured: form.is_featured };
  if (form.id) { const { error } = await supabase.from("blog_posts").update(payload).eq("id", form.id); if (error) throw error; }
  else { const { error } = await supabase.from("blog_posts").insert(payload); if (error) throw error; }
}

const EMPTY_BLOG = { title: "", slug: "", excerpt: "", body: "", image_url: "", video_url: "", category: "", read_time: "5 min", is_published: false, is_featured: false };

function BlogForm({ initial, onClose }: any) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ?? EMPTY_BLOG);
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));
  const save = useMutation({ mutationFn: () => upsertBlog(form), onSuccess: () => { qc.invalidateQueries({ queryKey: ["blog-admin"] }); qc.invalidateQueries({ queryKey: ["blog"] }); toast.success("Artigo guardado!"); onClose(); }, onError: (e: any) => toast.error(e.message) });
  return (
    <Modal title={initial ? "Editar Artigo" : "Novo Artigo"} onClose={onClose}>
      <div className="space-y-3">
        <div><label className={labelCls}>Título *</label><input value={form.title} onChange={f("title")} className={inputCls} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className={labelCls}>Categoria</label><input value={form.category} onChange={f("category")} className={inputCls} placeholder="Ex: Redes" /></div>
          <div><label className={labelCls}>Tempo de leitura</label><input value={form.read_time} onChange={f("read_time")} className={inputCls} placeholder="5 min" /></div>
        </div>
        <div><label className={labelCls}>Resumo (excerpt)</label><textarea value={form.excerpt} onChange={f("excerpt")} rows={2} className={inputCls} /></div>
        <div><label className={labelCls}>Corpo do artigo</label><textarea value={form.body} onChange={f("body")} rows={6} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Imagem de Capa</label>
          <ImageUploader
            value={form.image_url}
            onChange={(url) => setForm((p: any) => ({ ...p, image_url: url }))}
            folder="blog"
          />
        </div>
        <div>
          <label className={labelCls} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Video style={{ width: 12, height: 12 }} /> Vídeo do Artigo (opcional)
          </label>
          <p className="text-xs text-gray-400 mb-2">MP4, WebM, MOV ou URL do YouTube/Vimeo</p>
          <VideoUploader
            value={form.video_url}
            onChange={(url) => setForm((p: any) => ({ ...p, video_url: url }))}
          />
        </div>
        <div className="flex gap-3">
          {[{ k: "is_published", l: "Publicado" }, { k: "is_featured", l: "Destaque" }].map(({ k, l }) => (
            <button key={k} type="button" onClick={() => setForm((p: any) => ({ ...p, [k]: !p[k] }))}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 ${(form as any)[k] ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
              {(form as any)[k] ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}{l}
            </button>
          ))}
        </div>
        <div className="flex gap-3 pt-3 border-t">
          <button onClick={() => save.mutate()} disabled={save.isPending || !form.title}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
            style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Guardar
          </button>
          <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold">Cancelar</button>
        </div>
      </div>
    </Modal>
  );
}

export function BlogManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<any>(null);
  const [showNew, setShowNew] = useState(false);
  const { data: posts = [], isLoading } = useQuery({ queryKey: ["blog-admin"], queryFn: getBlogAdmin });
  const del = useMutation({ mutationFn: async (id: string) => { const r = await supabase.from("blog_posts").delete().eq("id", id); if (r.error) throw r.error; }, onSuccess: () => { qc.invalidateQueries({ queryKey: ["blog-admin"] }); toast.success("Artigo eliminado"); } });
  const toggle = useMutation({ mutationFn: async (p: any) => { const r = await supabase.from("blog_posts").update({ is_published: !p.is_published }).eq("id", p.id); if (r.error) throw r.error; }, onSuccess: () => qc.invalidateQueries({ queryKey: ["blog-admin"] }) });

  return (
    <div>
      {(showNew || editing) && <BlogForm initial={editing} onClose={() => { setShowNew(false); setEditing(null); }} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão do Blog</h1>
        <button onClick={() => setShowNew(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}><Plus className="w-4 h-4" /> Novo Artigo</button>
      </div>
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div> : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden divide-y">
          {posts.length === 0 && <div className="p-12 text-center text-gray-400"><p className="font-semibold">Nenhum artigo.</p></div>}
          {posts.map((p: any) => (
            <div key={p.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
              {p.image_url && <img src={p.image_url} alt="" className="w-14 h-14 object-cover rounded-xl shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm line-clamp-1" style={{ color: DARK }}>{p.title}</div>
                <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                  {p.category} · {new Date(p.created_at).toLocaleDateString("pt-PT")}
                  {p.video_url && <span className="flex items-center gap-0.5 text-purple-500 font-semibold"><Video className="w-3 h-3" /> Vídeo</span>}
                </div>
              </div>
              <button onClick={() => toggle.mutate(p)} className={`px-3 py-1 rounded-full text-xs font-bold ${p.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{p.is_published ? "Publicado" : "Rascunho"}</button>
              <button onClick={() => setEditing(p)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"><Edit2 className="w-3.5 h-3.5" /></button>
              <button onClick={() => { if (confirm("Eliminar?")) del.mutate(p.id); }} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────── HIGHLIGHTS MANAGER ─── */
async function getHighlightsAdmin() {
  const { data, error } = await supabase.from("highlights").select("*").order("sort_order").order("created_at", { ascending: false });
  if (error) throw error; return data ?? [];
}
async function upsertHighlight(form: any) {
  const payload = { title: form.title, excerpt: form.excerpt, body: form.body, image_url: form.image_url, video_url: form.video_url || null, category: form.category, is_published: form.is_published, is_featured: form.is_featured, sort_order: parseInt(form.sort_order) || 0 };
  if (form.id) { const { error } = await supabase.from("highlights").update(payload).eq("id", form.id); if (error) throw error; }
  else { const { error } = await supabase.from("highlights").insert(payload); if (error) throw error; }
}
const EMPTY_HL = { title: "", excerpt: "", body: "", image_url: "", video_url: "", category: "Institucional", is_published: false, is_featured: false, sort_order: "0" };

function HighlightForm({ initial, onClose }: any) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ? { ...initial, sort_order: String(initial.sort_order ?? 0), video_url: initial.video_url ?? "" } : EMPTY_HL);
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));
  const save = useMutation({ mutationFn: () => upsertHighlight(form), onSuccess: () => { qc.invalidateQueries({ queryKey: ["highlights-admin"] }); qc.invalidateQueries({ queryKey: ["highlights"] }); toast.success("Guardado!"); onClose(); }, onError: (e: any) => toast.error(e.message) });
  return (
    <Modal title={initial ? "Editar Acontecimento" : "Novo Acontecimento"} onClose={onClose}>
      <div className="space-y-3">
        <div><label className={labelCls}>Título *</label><input value={form.title} onChange={f("title")} className={inputCls} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className={labelCls}>Categoria</label><input value={form.category} onChange={f("category")} className={inputCls} /></div>
          <div><label className={labelCls}>Ordem</label><input type="number" value={form.sort_order} onChange={f("sort_order")} className={inputCls} /></div>
        </div>
        <div><label className={labelCls}>Resumo</label><textarea value={form.excerpt} onChange={f("excerpt")} rows={2} className={inputCls} /></div>
        <div><label className={labelCls}>Corpo</label><textarea value={form.body} onChange={f("body")} rows={4} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Imagem</label>
          <ImageUploader
            value={form.image_url}
            onChange={(url) => setForm((p: any) => ({ ...p, image_url: url }))}
            folder="highlights"
          />
        </div>
        <div>
          <label className={labelCls} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Video style={{ width: 12, height: 12 }} /> Vídeo do Acontecimento (opcional)
          </label>
          <p className="text-xs text-gray-400 mb-2">MP4, WebM, MOV ou URL do YouTube/Vimeo</p>
          <VideoUploader
            value={form.video_url}
            onChange={(url) => setForm((p: any) => ({ ...p, video_url: url }))}
          />
        </div>
        <div className="flex gap-3">
          {[{ k: "is_published", l: "Publicado" }, { k: "is_featured", l: "Destaque" }].map(({ k, l }) => (
            <button key={k} type="button" onClick={() => setForm((p: any) => ({ ...p, [k]: !p[k] }))}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 ${(form as any)[k] ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
              {(form as any)[k] ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}{l}
            </button>
          ))}
        </div>
        <div className="flex gap-3 pt-3 border-t">
          <button onClick={() => save.mutate()} disabled={save.isPending || !form.title} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Guardar
          </button>
          <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold">Cancelar</button>
        </div>
      </div>
    </Modal>
  );
}

export function HighlightsManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<any>(null);
  const [showNew, setShowNew] = useState(false);
  const { data: items = [], isLoading } = useQuery({ queryKey: ["highlights-admin"], queryFn: getHighlightsAdmin });
  const del = useMutation({ mutationFn: async (id: string) => { const r = await supabase.from("highlights").delete().eq("id", id); if (r.error) throw r.error; }, onSuccess: () => { qc.invalidateQueries({ queryKey: ["highlights-admin"] }); toast.success("Eliminado"); } });
  const toggle = useMutation({ mutationFn: async (h: any) => { const r = await supabase.from("highlights").update({ is_published: !h.is_published }).eq("id", h.id); if (r.error) throw r.error; }, onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights-admin"] }) });

  return (
    <div>
      {(showNew || editing) && <HighlightForm initial={editing} onClose={() => { setShowNew(false); setEditing(null); }} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-black" style={{ color: DARK }}>Acontecimentos & Destaques</h1>
        <button onClick={() => setShowNew(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}><Plus className="w-4 h-4" /> Novo Acontecimento</button>
      </div>
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div> : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden divide-y">
          {items.length === 0 && <div className="p-12 text-center text-gray-400"><p className="font-semibold">Nenhum acontecimento.</p></div>}
          {items.map((h: any) => (
            <div key={h.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
              {h.image_url && <img src={h.image_url} alt="" className="w-14 h-14 object-cover rounded-xl shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm line-clamp-1" style={{ color: DARK }}>{h.title}</div>
                <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                  {h.category}
                  {h.video_url && <span className="flex items-center gap-0.5 text-purple-500 font-semibold"><Video className="w-3 h-3" /> Vídeo</span>}
                </div>
              </div>
              <button onClick={() => toggle.mutate(h)} className={`px-3 py-1 rounded-full text-xs font-bold ${h.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{h.is_published ? "Publicado" : "Oculto"}</button>
              <button onClick={() => setEditing(h)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"><Edit2 className="w-3.5 h-3.5" /></button>
              <button onClick={() => { if (confirm("Eliminar?")) del.mutate(h.id); }} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────── CATEGORIES MANAGER ─── */
async function getCatsAdmin() {
  const { data, error } = await supabase.from("categories").select("id, name, slug, description, is_active").order("name");
  if (error) throw error; return data ?? [];
}
async function upsertCat(form: any) {
  const payload = { name: form.name, slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-"), description: form.description, is_active: form.is_active };
  if (form.id) { const { error } = await supabase.from("categories").update(payload).eq("id", form.id); if (error) throw error; }
  else { const { error } = await supabase.from("categories").insert(payload); if (error) throw error; }
}

function CatForm({ initial, onClose }: any) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ?? { name: "", slug: "", description: "", is_active: true });
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));
  const save = useMutation({ mutationFn: () => upsertCat(form), onSuccess: () => { qc.invalidateQueries({ queryKey: ["cats-admin"] }); qc.invalidateQueries({ queryKey: ["categories"] }); toast.success("Categoria guardada!"); onClose(); }, onError: (e: any) => toast.error(e.message) });
  return (
    <Modal title={initial ? "Editar Categoria" : "Nova Categoria"} onClose={onClose}>
      <div className="space-y-3">
        <div><label className={labelCls}>Nome *</label><input value={form.name} onChange={f("name")} className={inputCls} /></div>
        <div><label className={labelCls}>Slug (URL)</label><input value={form.slug} onChange={f("slug")} className={inputCls} placeholder="auto-gerado" /></div>
        <div><label className={labelCls}>Descrição</label><textarea value={form.description} onChange={f("description")} rows={2} className={inputCls} /></div>
        <button type="button" onClick={() => setForm((p: any) => ({ ...p, is_active: !p.is_active }))}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 ${form.is_active ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
          {form.is_active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />} Activa
        </button>
        <div className="flex gap-3 pt-3 border-t">
          <button onClick={() => save.mutate()} disabled={save.isPending || !form.name} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Guardar
          </button>
          <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold">Cancelar</button>
        </div>
      </div>
    </Modal>
  );
}

export function CategoriesManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<any>(null);
  const [showNew, setShowNew] = useState(false);
  const { data: cats = [], isLoading } = useQuery({ queryKey: ["cats-admin"], queryFn: getCatsAdmin });
  const del = useMutation({ mutationFn: async (id: string) => { const r = await supabase.from("categories").delete().eq("id", id); if (r.error) throw r.error; }, onSuccess: () => { qc.invalidateQueries({ queryKey: ["cats-admin"] }); toast.success("Eliminado"); } });

  return (
    <div>
      {(showNew || editing) && <CatForm initial={editing} onClose={() => { setShowNew(false); setEditing(null); }} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-black" style={{ color: DARK }}>Categorias de Produto</h1>
        <button onClick={() => setShowNew(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}><Plus className="w-4 h-4" /> Nova Categoria</button>
      </div>
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div> : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: "#F5F3FF" }}>
              <tr>{["Nome", "Slug", "Estado", "Acções"].map(h => <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>)}</tr>
            </thead>
            <tbody>
              {cats.map((c: any) => (
                <tr key={c.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-sm" style={{ color: DARK }}>{c.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">{c.slug}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-bold ${c.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{c.is_active ? "Activa" : "Inactiva"}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button onClick={() => setEditing(c)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => { if (confirm(`Eliminar "${c.name}"?`)) del.mutate(c.id); }} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {cats.length === 0 && <div className="p-12 text-center text-gray-400"><p className="font-semibold">Nenhuma categoria.</p></div>}
        </div>
      )}
    </div>
  );
}
