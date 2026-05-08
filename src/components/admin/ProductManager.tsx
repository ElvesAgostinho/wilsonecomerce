/**
 * 3ADM Admin — Product Manager (CRUD completo inline)
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Save, Loader2, Package, ToggleLeft, ToggleRight } from "lucide-react";

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";

const EMPTY_PRODUCT = {
  name: "", slug: "", sku: "", description: "", price: "", old_price: "",
  stock: "", main_image: "", category_id: "", brand_id: "",
  is_featured: false, is_flash: false, is_active: true,
};

async function adminGetProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, sku, price, old_price, stock, main_image, is_active, is_featured, is_flash, category_id, brand_id, categories(name), brands(name)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

async function adminGetCategories() {
  const { data } = await supabase.from("categories").select("id, name").order("name");
  return data ?? [];
}

async function adminGetBrands() {
  const { data } = await supabase.from("brands").select("id, name").order("name");
  return data ?? [];
}

async function upsertProduct(form: any) {
  const payload = {
    name: form.name,
    slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
    sku: form.sku,
    description: form.description,
    price: parseFloat(form.price) || 0,
    old_price: form.old_price ? parseFloat(form.old_price) : null,
    stock: parseInt(form.stock) || 0,
    main_image: form.main_image,
    category_id: form.category_id || null,
    brand_id: form.brand_id || null,
    is_featured: form.is_featured,
    is_flash: form.is_flash,
    is_active: form.is_active,
  };
  if (form.id) {
    const { error } = await supabase.from("products").update(payload).eq("id", form.id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("products").insert(payload);
    if (error) throw error;
  }
}

async function deleteProduct(id: string) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

async function toggleProductActive(id: string, current: boolean) {
  const { error } = await supabase.from("products").update({ is_active: !current }).eq("id", id);
  if (error) throw error;
}

function ProductForm({ initial, onClose }: { initial?: any; onClose: () => void }) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ? {
    ...initial, price: String(initial.price), old_price: initial.old_price ? String(initial.old_price) : "",
    stock: String(initial.stock),
  } : EMPTY_PRODUCT);

  const { data: categories = [] } = useQuery({ queryKey: ["admin-cats"], queryFn: adminGetCategories });
  const { data: brands = [] } = useQuery({ queryKey: ["admin-brands"], queryFn: adminGetBrands });

  const save = useMutation({
    mutationFn: () => upsertProduct(form),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast.success(initial ? "Produto actualizado!" : "Produto criado!");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p: any) => ({ ...p, [k]: e.target.value }));

  const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
  const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black text-lg">{initial ? "Editar Produto" : "Novo Produto"}</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelCls}>Nome do Produto *</label>
              <input value={form.name} onChange={f("name")} className={inputCls} placeholder="Ex: MikroTik RB750Gr3" />
            </div>
            <div>
              <label className={labelCls}>SKU / Referência</label>
              <input value={form.sku} onChange={f("sku")} className={inputCls} placeholder="Ex: MT-RB750GR3" />
            </div>
            <div>
              <label className={labelCls}>Slug (URL)</label>
              <input value={form.slug} onChange={f("slug")} className={inputCls} placeholder="auto-gerado se vazio" />
            </div>
            <div>
              <label className={labelCls}>Preço (Kz) *</label>
              <input type="number" value={form.price} onChange={f("price")} className={inputCls} placeholder="0" />
            </div>
            <div>
              <label className={labelCls}>Preço Antigo / Promoção (Kz)</label>
              <input type="number" value={form.old_price} onChange={f("old_price")} className={inputCls} placeholder="0" />
            </div>
            <div>
              <label className={labelCls}>Stock (unidades)</label>
              <input type="number" value={form.stock} onChange={f("stock")} className={inputCls} placeholder="0" />
            </div>
            <div>
              <label className={labelCls}>Categoria</label>
              <select value={form.category_id} onChange={f("category_id")} className={inputCls}>
                <option value="">Sem categoria</option>
                {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Marca</label>
              <select value={form.brand_id} onChange={f("brand_id")} className={inputCls}>
                <option value="">Sem marca</option>
                {brands.map((b: any) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>URL da Imagem Principal</label>
              <input value={form.main_image} onChange={f("main_image")} className={inputCls} placeholder="https://..." />
              {form.main_image && <img src={form.main_image} alt="" className="mt-2 h-20 w-20 object-cover rounded-lg border" />}
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Descrição</label>
              <textarea value={form.description} onChange={f("description")} rows={4} className={inputCls} placeholder="Descrição completa do produto..." />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            {[
              { k: "is_active", label: "Produto Activo" },
              { k: "is_featured", label: "Em Destaque" },
              { k: "is_flash", label: "Flash Deal" },
            ].map(({ k, label }) => (
              <button key={k} type="button" onClick={() => setForm((p: any) => ({ ...p, [k]: !p[k] }))}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${(form as any)[k] ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
                {(form as any)[k] ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                {label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <button onClick={() => save.mutate()} disabled={save.isPending || !form.name}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {initial ? "Guardar Alterações" : "Criar Produto"}
            </button>
            <button onClick={onClose} className="px-6 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductManager() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState("");

  const { data: products = [], isLoading } = useQuery({ queryKey: ["admin-products"], queryFn: adminGetProducts });

  const del = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-products"] }); qc.invalidateQueries({ queryKey: ["products"] }); toast.success("Produto eliminado"); },
  });

  const toggle = useMutation({
    mutationFn: ({ id, active }: any) => toggleProductActive(id, active),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-products"] }); qc.invalidateQueries({ queryKey: ["products"] }); },
  });

  const filtered = products.filter((p: any) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {(showForm || editing) && (
        <ProductForm initial={editing} onClose={() => { setShowForm(false); setEditing(null); }} />
      )}

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Produtos</h1>
          <p className="text-sm text-gray-500 mt-0.5">{products.length} produtos cadastrados</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black"
          style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Plus className="w-4 h-4" /> Novo Produto
        </button>
      </div>

      <div className="mb-4">
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Pesquisar por nome ou SKU..."
          className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary max-w-sm" />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: "#F5F3FF" }}>
                <tr>{["Produto", "SKU", "Preço", "Stock", "Categoria", "Estado", "Acções"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {filtered.map((p: any) => (
                  <tr key={p.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.main_image
                          ? <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded-lg shrink-0" />
                          : <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0"><Package className="w-5 h-5 text-gray-300" /></div>}
                        <div>
                          <div className="font-bold text-xs line-clamp-1" style={{ color: DARK }}>{p.name}</div>
                          <div className="flex gap-1 mt-0.5">
                            {p.is_featured && <span className="text-[10px] px-1.5 rounded" style={{ background: "#F5F0FF", color: P }}>Destaque</span>}
                            {p.is_flash && <span className="text-[10px] px-1.5 rounded" style={{ background: "#FFF9E6", color: "#B45309" }}>Flash</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">{p.sku ?? "—"}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-xs" style={{ color: P }}>{formatKz(p.price)}</div>
                      {p.old_price && <div className="text-[11px] text-gray-400 line-through">{formatKz(p.old_price)}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${p.stock === 0 ? "text-red-600" : p.stock <= 5 ? "text-orange-500" : "text-green-600"}`}>
                        {p.stock} un.
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{(p.categories as any)?.name ?? "—"}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggle.mutate({ id: p.id, active: p.is_active })}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${p.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {p.is_active ? "Activo" : "Inactivo"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setEditing(p)}
                          className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-all">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => { if (confirm(`Eliminar "${p.name}"?`)) del.mutate(p.id); }}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-12 text-center text-gray-400">
                <Package className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p className="font-semibold">Nenhum produto encontrado.</p>
                <button onClick={() => setShowForm(true)} className="mt-3 text-sm font-bold" style={{ color: P }}>+ Criar primeiro produto</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
