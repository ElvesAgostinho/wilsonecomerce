/**
 * 3ADM Admin — Coupons Manager
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Save, Loader2, Tag, Copy } from "lucide-react";
import { formatKz } from "@/lib/format";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E", GOLD = "#F5C400";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

async function getCoupons() {
  const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
async function upsertCoupon(c: any) {
  const payload = {
    code: c.code.toUpperCase().trim(),
    type: c.type,
    value: parseFloat(c.value) || 0,
    min_order: c.min_order ? parseFloat(c.min_order) : null,
    max_uses: c.max_uses ? parseInt(c.max_uses) : null,
    valid_from: c.valid_from || null,
    valid_until: c.valid_until || null,
    is_active: c.is_active,
    description: c.description || null,
  };
  if (c.id) { const { error } = await supabase.from("coupons").update(payload).eq("id", c.id); if (error) throw error; }
  else { const { error } = await supabase.from("coupons").insert(payload); if (error) throw error; }
}
async function deleteCoupon(id: string) {
  const { error } = await supabase.from("coupons").delete().eq("id", id);
  if (error) throw error;
}

const EMPTY = { code: "", type: "percentage", value: "", min_order: "", max_uses: "", valid_from: "", valid_until: "", is_active: true, description: "" };

function CouponForm({ initial, onClose }: { initial?: any; onClose: () => void }) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ? {
    ...initial, value: String(initial.value ?? ""), min_order: initial.min_order ? String(initial.min_order) : "",
    max_uses: initial.max_uses ? String(initial.max_uses) : "",
    valid_from: initial.valid_from ? initial.valid_from.slice(0, 10) : "",
    valid_until: initial.valid_until ? initial.valid_until.slice(0, 10) : "",
  } : EMPTY);
  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((p: any) => ({ ...p, [k]: e.target.value }));

  const save = useMutation({
    mutationFn: () => upsertCoupon(form),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-coupons"] }); toast.success(initial ? "Cupão actualizado!" : "Cupão criado!"); onClose(); },
    onError: (e: any) => toast.error(e.message),
  });

  const genCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const code = "3ADM-" + Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    setForm((p: any) => ({ ...p, code }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b sticky top-0" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black">{initial ? "Editar Cupão" : "Novo Cupão"}</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className={labelCls}>Código do Cupão *</label>
            <div className="flex gap-2">
              <input value={form.code} onChange={f("code")} className={inputCls} placeholder="EX: PROMO20" style={{ textTransform: "uppercase" }} />
              <button onClick={genCode} title="Gerar código aleatório"
                className="px-3 py-2 rounded-xl border text-xs font-bold hover:bg-purple-50 shrink-0" style={{ color: P }}>Auto</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Tipo *</label>
              <select value={form.type} onChange={f("type")} className={inputCls}>
                <option value="percentage">Percentagem (%)</option>
                <option value="fixed">Valor Fixo (Kz)</option>
                <option value="free_shipping">Envio Grátis</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>{form.type === "percentage" ? "Desconto (%)" : form.type === "fixed" ? "Valor (Kz)" : "—"}</label>
              <input type="number" value={form.value} onChange={f("value")} className={inputCls} disabled={form.type === "free_shipping"} placeholder={form.type === "percentage" ? "20" : "5000"} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>Pedido mínimo (Kz)</label><input type="number" value={form.min_order} onChange={f("min_order")} className={inputCls} placeholder="0" /></div>
            <div><label className={labelCls}>Usos máximos</label><input type="number" value={form.max_uses} onChange={f("max_uses")} className={inputCls} placeholder="Ilimitado" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>Válido a partir de</label><input type="date" value={form.valid_from} onChange={f("valid_from")} className={inputCls} /></div>
            <div><label className={labelCls}>Válido até</label><input type="date" value={form.valid_until} onChange={f("valid_until")} className={inputCls} /></div>
          </div>
          <div><label className={labelCls}>Descrição interna</label><textarea value={form.description} onChange={f("description")} rows={2} className={inputCls} placeholder="Nota interna..." /></div>
          <button type="button" onClick={() => setForm((p: any) => ({ ...p, is_active: !p.is_active }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${form.is_active ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
            Cupão {form.is_active ? "Activo" : "Inactivo"}
          </button>
          <div className="flex gap-3 pt-2 border-t">
            <button onClick={() => save.mutate()} disabled={save.isPending || !form.code}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {initial ? "Guardar" : "Criar Cupão"}
            </button>
            <button onClick={onClose} className="px-6 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CouponsManager() {
  const qc = useQueryClient();
  const [form, setForm] = useState<any>(null);
  const { data: coupons = [], isLoading } = useQuery({ queryKey: ["admin-coupons"], queryFn: getCoupons });
  const del = useMutation({ mutationFn: deleteCoupon, onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-coupons"] }); toast.success("Cupão eliminado"); } });

  const copyCode = (code: string) => { navigator.clipboard.writeText(code); toast.success("Código copiado!"); };

  const isExpired = (v: string | null) => v && new Date(v) < new Date();
  const isNotStarted = (v: string | null) => v && new Date(v) > new Date();

  return (
    <div>
      {form !== null && <CouponForm initial={form.id ? form : undefined} onClose={() => setForm(null)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div><h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Cupões</h1><p className="text-sm text-gray-500">{coupons.length} cupões</p></div>
        <button onClick={() => setForm({})} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Plus className="w-4 h-4" /> Novo Cupão
        </button>
      </div>
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div> : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: "#F5F3FF" }}>
              <tr>{["Código", "Tipo", "Desconto", "Usos", "Validade", "Estado", ""].map(h => (
                <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500 whitespace-nowrap">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {coupons.map((c: any) => {
                const expired = isExpired(c.valid_until);
                const notStarted = isNotStarted(c.valid_from);
                const statusOk = c.is_active && !expired && !notStarted;
                return (
                  <tr key={c.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <code className="font-mono font-black text-sm px-2 py-1 rounded-lg" style={{ background: "#F5F0FF", color: P }}>{c.code}</code>
                        <button onClick={() => copyCode(c.code)} className="text-gray-300 hover:text-purple-500 transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 capitalize">{c.type === "percentage" ? "%" : c.type === "fixed" ? "Fixo" : "Envio Grátis"}</td>
                    <td className="px-4 py-3 font-bold text-xs" style={{ color: DARK }}>{c.type === "percentage" ? `${c.value}%` : c.type === "fixed" ? formatKz(c.value) : "—"}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{c.uses_count ?? 0}{c.max_uses ? `/${c.max_uses}` : ""}</td>
                    <td className="px-4 py-3 text-xs text-gray-400">{c.valid_until ? new Date(c.valid_until).toLocaleDateString("pt-PT") : "Sem limite"}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${statusOk ? "bg-green-100 text-green-700" : expired ? "bg-red-100 text-red-600" : notStarted ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"}`}>
                        {statusOk ? "Activo" : expired ? "Expirado" : notStarted ? "Agendado" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setForm(c)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"><Edit2 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => { if (confirm(`Eliminar cupão "${c.code}"?`)) del.mutate(c.id); }} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {coupons.length === 0 && <div className="p-12 text-center text-gray-400"><Tag className="w-10 h-10 mx-auto mb-3 opacity-20" /><p>Nenhum cupão criado.</p></div>}
        </div>
      )}
    </div>
  );
}
