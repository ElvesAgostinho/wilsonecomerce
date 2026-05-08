/**
 * 3ADM Admin — Brands Manager
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Save, Loader2, Building2, ToggleLeft, ToggleRight } from "lucide-react";
import { ImageUploader } from "./ImageUploader";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

async function getBrands() {
  const { data, error } = await supabase.from("brands").select("*").order("sort_order").order("name");
  if (error) throw error;
  return data ?? [];
}
async function upsertBrand(b: any) {
  const payload = { name: b.name, slug: b.slug || b.name.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,""), logo_url: b.logo_url || null, website: b.website || null, is_active: b.is_active, sort_order: parseInt(b.sort_order) || 0 };
  if (b.id) { const { error } = await supabase.from("brands").update(payload).eq("id", b.id); if (error) throw error; }
  else { const { error } = await supabase.from("brands").insert(payload); if (error) throw error; }
}
async function deleteBrand(id: string) {
  const { error } = await supabase.from("brands").delete().eq("id", id);
  if (error) throw error;
}

const EMPTY = { name: "", slug: "", logo_url: "", website: "", is_active: true, sort_order: "0" };

function BrandForm({ initial, onClose }: { initial?: any; onClose: () => void }) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ? { ...initial, sort_order: String(initial.sort_order ?? 0), logo_url: initial.logo_url ?? "" } : EMPTY);
  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((p: any) => ({ ...p, [k]: e.target.value }));

  const save = useMutation({
    mutationFn: () => upsertBrand(form),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-brands-mgr"] }); toast.success(initial ? "Marca actualizada!" : "Marca criada!"); onClose(); },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black">{initial ? "Editar Marca" : "Nova Marca"}</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div><label className={labelCls}>Nome *</label><input value={form.name} onChange={f("name")} className={inputCls} placeholder="Ex: Ubiquiti" /></div>
          <div><label className={labelCls}>Slug (auto)</label><input value={form.slug} onChange={f("slug")} className={inputCls} placeholder="ubiquiti" /></div>
          <div><label className={labelCls}>Website</label><input value={form.website} onChange={f("website")} className={inputCls} placeholder="https://ubiquiti.com" /></div>
          <div><label className={labelCls}>Ordem de exibição</label><input type="number" value={form.sort_order} onChange={f("sort_order")} className={inputCls} /></div>
          <div><label className={labelCls}>Logo da Marca</label><ImageUploader value={form.logo_url} onChange={(url) => setForm((p: any) => ({ ...p, logo_url: url }))} folder="brands" /></div>
          <button type="button" onClick={() => setForm((p: any) => ({ ...p, is_active: !p.is_active }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${form.is_active ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
            {form.is_active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />} Marca Activa
          </button>
          <div className="flex gap-3 pt-2 border-t">
            <button onClick={() => save.mutate()} disabled={save.isPending || !form.name}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {initial ? "Guardar" : "Criar Marca"}
            </button>
            <button onClick={onClose} className="px-6 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandsManager() {
  const qc = useQueryClient();
  const [form, setForm] = useState<any>(null);
  const { data: brands = [], isLoading } = useQuery({ queryKey: ["admin-brands-mgr"], queryFn: getBrands });
  const del = useMutation({ mutationFn: deleteBrand, onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-brands-mgr"] }); toast.success("Marca eliminada"); } });

  return (
    <div>
      {form !== null && <BrandForm initial={form.id ? form : undefined} onClose={() => setForm(null)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div><h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Marcas</h1><p className="text-sm text-gray-500">{brands.length} marcas</p></div>
        <button onClick={() => setForm({})} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Plus className="w-4 h-4" /> Nova Marca
        </button>
      </div>
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map((b: any) => (
            <div key={b.id} className="bg-white rounded-2xl border p-4 flex items-center gap-4 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-xl bg-gray-50 border flex items-center justify-center shrink-0 overflow-hidden">
                {b.logo_url ? <img src={b.logo_url} alt={b.name} className="w-full h-full object-contain p-1" /> : <Building2 className="w-6 h-6 text-gray-300" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate" style={{ color: DARK }}>{b.name}</div>
                {b.website && <a href={b.website} target="_blank" rel="noreferrer" className="text-xs text-purple-500 hover:underline truncate block">{b.website}</a>}
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${b.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{b.is_active ? "Activa" : "Inactiva"}</span>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => setForm(b)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"><Edit2 className="w-3.5 h-3.5" /></button>
                <button onClick={() => { if (confirm(`Eliminar "${b.name}"?`)) del.mutate(b.id); }} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
