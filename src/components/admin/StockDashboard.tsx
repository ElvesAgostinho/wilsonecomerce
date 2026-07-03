/**
 * 3ADM Admin — Stock Dashboard
 * Painel dedicado à gestão e monitorização de inventário em tempo real
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import {
  AlertTriangle, Package, TrendingDown, TrendingUp, Warehouse, Clock,
  RefreshCw, CheckCircle2, Loader2, XCircle, Truck, BarChart3,
  ArrowUp, ArrowDown, Plus, X, Save,
} from "lucide-react";

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

// ─── DATA FETCHERS ────────────────────────────────────────────
async function getStockOverview() {
  const { data, error } = await supabase
    .from("products")
    .select(`id, name, sku, price, cost_price, stock, stock_available, stock_reserved, stock_in_transit,
             min_stock, reorder_point, is_active, main_image, warehouse_location, last_sold_at,
             categories(name), brands(name)`)
    .order("stock", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

async function getTransitItems() {
  const { data, error } = await supabase
    .from("product_transit")
    .select("*, products(id, name, sku, main_image, stock)")
    .neq("status", "Recebido")
    .order("expected_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

// ─── KPI CARD ─────────────────────────────────────────────────
function KpiCard({ icon: Icon, label, value, sub, colorClass, onClick, active }: any) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-2xl border-2 transition-all w-full ${active ? "border-primary shadow-md" : "border-transparent bg-white shadow-sm hover:shadow-md"}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-2xl font-black" style={{ color: DARK }}>{value ?? "—"}</div>
      <div className="text-xs font-semibold text-gray-500 mt-0.5">{label}</div>
      {sub && <div className="text-[11px] text-gray-400 mt-1">{sub}</div>}
    </button>
  );
}

// ─── STOCK ADJUSTMENT MODAL ───────────────────────────────────
function StockAdjustModal({ product, onClose }: { product: any; onClose: () => void }) {
  const qc = useQueryClient();
  const [type, setType] = useState<"entrada" | "saida" | "ajuste">("entrada");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");

  const adjust = useMutation({
    mutationFn: async () => {
      const qtyNum = parseInt(qty);
      if (!qtyNum || qtyNum <= 0) throw new Error("Quantidade inválida.");
      const newStock =
        type === "entrada" ? product.stock + qtyNum :
        type === "saida" ? Math.max(0, product.stock - qtyNum) :
        qtyNum;

      await supabase.from("products").update({
        stock: newStock,
        stock_available: Math.max(0, newStock - (product.stock_reserved ?? 0)),
        updated_at: new Date().toISOString(),
      }).eq("id", product.id);

      await supabase.from("stock_movements").insert({
        product_id: product.id,
        type,
        qty: qtyNum,
        qty_before: product.stock,
        qty_after: newStock,
        note: note || `Ajuste manual — ${type}`,
        movement_date: new Date().toISOString(),
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["stock-overview"] });
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast.success("Stock actualizado com sucesso!");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-5 rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <div>
            <h2 className="text-white font-black">Ajustar Stock</h2>
            <p className="text-white/60 text-xs mt-0.5">{product.name}</p>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
            {product.main_image && <img src={product.main_image} alt="" className="w-12 h-12 object-cover rounded-lg" />}
            <div>
              <div className="font-bold text-sm">{product.name}</div>
              <div className="text-xs text-gray-400">Stock actual: <strong>{product.stock} un.</strong></div>
            </div>
          </div>

          <div>
            <label className={labelCls}>Tipo de Movimentação</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { v: "entrada", label: "Entrada", Icon: ArrowDown, color: "text-green-700 bg-green-50 border-green-200" },
                { v: "saida", label: "Saída", Icon: ArrowUp, color: "text-red-700 bg-red-50 border-red-200" },
                { v: "ajuste", label: "Ajuste", Icon: RefreshCw, color: "text-blue-700 bg-blue-50 border-blue-200" },
              ].map(({ v, label, Icon, color }) => (
                <button key={v} type="button" onClick={() => setType(v as any)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 text-xs font-bold transition-all ${type === v ? color : "border-gray-200 text-gray-400"}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={labelCls}>{type === "ajuste" ? "Novo Total de Stock" : "Quantidade"}</label>
            <input type="number" value={qty} onChange={e => setQty(e.target.value)} className={inputCls} placeholder="0" min="0" autoFocus />
            {type !== "ajuste" && qty && (
              <p className="text-xs text-gray-400 mt-1">
                Stock após: <strong>{type === "entrada" ? product.stock + parseInt(qty) : Math.max(0, product.stock - parseInt(qty))} un.</strong>
              </p>
            )}
          </div>

          <div>
            <label className={labelCls}>Observação / Referência</label>
            <input value={note} onChange={e => setNote(e.target.value)} className={inputCls} placeholder="Ex: Compra PO-2024-001, Perda, Devolução..." />
          </div>

          <div className="flex gap-3 pt-2 border-t">
            <button onClick={() => adjust.mutate()} disabled={adjust.isPending || !qty}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {adjust.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Confirmar Ajuste
            </button>
            <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── TRANSIT MODAL ─────────────────────────────────────────────
function AddTransitModal({ onClose }: { onClose: () => void }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({ product_id: "", supplier: "", quantity: "", shipped_at: "", expected_at: "", status: "Em preparacao", notes: "" });

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products-min"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("id, name, sku").eq("is_active", true).order("name");
      return data ?? [];
    },
  });

  const save = useMutation({
    mutationFn: async () => {
      if (!form.product_id || !form.quantity) throw new Error("Produto e quantidade são obrigatórios.");
      const { error } = await supabase.from("product_transit").insert({
        product_id: form.product_id,
        supplier: form.supplier || null,
        quantity: parseInt(form.quantity),
        shipped_at: form.shipped_at || null,
        expected_at: form.expected_at || null,
        status: form.status,
        notes: form.notes || null,
      });
      if (error) throw error;
      // Actualizar stock_in_transit no produto
      const { data: prod } = await supabase.from("products").select("stock_in_transit").eq("id", form.product_id).single();
      await supabase.from("products").update({ stock_in_transit: (prod?.stock_in_transit ?? 0) + parseInt(form.quantity) }).eq("id", form.product_id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transit-items"] });
      qc.invalidateQueries({ queryKey: ["stock-overview"] });
      toast.success("Produto em trânsito registado!");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-5 rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black">Registar Produto em Trânsito</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-3">
          <div>
            <label className={labelCls}>Produto *</label>
            <select value={form.product_id} onChange={f("product_id")} className={inputCls}>
              <option value="">Seleccionar produto...</option>
              {products.map((p: any) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Quantidade *</label>
              <input type="number" value={form.quantity} onChange={f("quantity")} className={inputCls} placeholder="0" min="1" />
            </div>
            <div>
              <label className={labelCls}>Fornecedor</label>
              <input value={form.supplier} onChange={f("supplier")} className={inputCls} placeholder="Nome do fornecedor" />
            </div>
            <div>
              <label className={labelCls}>Data de Envio</label>
              <input type="date" value={form.shipped_at} onChange={f("shipped_at")} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Chegada Prevista</label>
              <input type="date" value={form.expected_at} onChange={f("expected_at")} className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Estado</label>
            <select value={form.status} onChange={f("status")} className={inputCls}>
              <option value="Em preparacao">Em Preparação</option>
              <option value="Enviado">Enviado</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Observações</label>
            <input value={form.notes} onChange={f("notes")} className={inputCls} placeholder="Nº de encomenda, transportadora..." />
          </div>
          <div className="flex gap-3 pt-2 border-t">
            <button onClick={() => save.mutate()} disabled={save.isPending || !form.product_id || !form.quantity}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Truck className="w-4 h-4" />}
              Registar
            </button>
            <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN STOCK DASHBOARD ──────────────────────────────────────
export function StockDashboard() {
  const qc = useQueryClient();
  const [view, setView] = useState<"all" | "lowstock" | "outofstock" | "transit" | "stopped">("all");
  const [adjustProduct, setAdjustProduct] = useState<any>(null);
  const [showTransitModal, setShowTransitModal] = useState(false);
  const [stoppedDays, setStoppedDays] = useState(30);

  const { data: products = [], isLoading, refetch } = useQuery({
    queryKey: ["stock-overview"],
    queryFn: getStockOverview,
  });

  const { data: transitItems = [], isLoading: loadingTransit } = useQuery({
    queryKey: ["transit-items"],
    queryFn: getTransitItems,
    enabled: view === "transit",
  });

  const confirmReceipt = useMutation({
    mutationFn: async (item: any) => {
      // Actualizar produto: adicionar stock, remover do trânsito
      const { data: prod } = await supabase.from("products").select("stock, stock_available, stock_in_transit").eq("id", item.product_id).single();
      const newStock = (prod?.stock ?? 0) + item.quantity;
      const newTransit = Math.max(0, (prod?.stock_in_transit ?? 0) - item.quantity);

      await supabase.from("products").update({
        stock: newStock,
        stock_available: newStock - ((prod as any)?.stock_reserved ?? 0),
        stock_in_transit: newTransit,
        updated_at: new Date().toISOString(),
      }).eq("id", item.product_id);

      // Marcar trânsito como recebido
      await supabase.from("product_transit").update({
        status: "Recebido",
        received_at: new Date().toISOString(),
      }).eq("id", item.id);

      // Registar movimento de entrada
      await supabase.from("stock_movements").insert({
        product_id: item.product_id,
        type: "entrada",
        qty: item.quantity,
        qty_before: prod?.stock ?? 0,
        qty_after: newStock,
        note: `Receção de mercadoria em trânsito${item.supplier ? ` — ${item.supplier}` : ""}`,
        reference: item.id,
        movement_date: new Date().toISOString(),
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transit-items"] });
      qc.invalidateQueries({ queryKey: ["stock-overview"] });
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast.success("Receção confirmada! Stock actualizado.");
    },
    onError: (e: any) => toast.error(e.message),
  });

  // ── Computed metrics ──
  const totalProducts = products.length;
  const activeProducts = products.filter((p: any) => p.is_active).length;
  const outOfStock = products.filter((p: any) => p.stock === 0 && p.is_active).length;
  const lowStock = products.filter((p: any) => p.stock > 0 && p.stock <= (p.min_stock ?? 5) && p.is_active).length;
  const inTransit = products.filter((p: any) => (p.stock_in_transit ?? 0) > 0).length;
  const reserved = products.filter((p: any) => (p.stock_reserved ?? 0) > 0).length;
  const totalInventoryValue = products.reduce((s: number, p: any) => s + (p.stock * (p.cost_price ?? p.price ?? 0)), 0);

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - stoppedDays);
  const stoppedProducts = products.filter((p: any) =>
    p.is_active && p.stock > 0 && (!p.last_sold_at || new Date(p.last_sold_at) < cutoffDate)
  );

  // ── Filtered list ──
  const filtered =
    view === "lowstock" ? products.filter((p: any) => p.stock > 0 && p.stock <= (p.min_stock ?? 5) && p.is_active) :
    view === "outofstock" ? products.filter((p: any) => p.stock === 0 && p.is_active) :
    view === "stopped" ? stoppedProducts :
    products;

  const MOVEMENT_TYPES = [
    { type: "entrada", label: "Compra/Entrada", color: "bg-green-100 text-green-700" },
    { type: "saida", label: "Saída/Venda", color: "bg-red-100 text-red-700" },
    { type: "ajuste", label: "Ajuste", color: "bg-blue-100 text-blue-700" },
    { type: "perda", label: "Perda/Dano", color: "bg-gray-100 text-gray-600" },
  ];

  return (
    <div className="space-y-6">
      {adjustProduct && <StockAdjustModal product={adjustProduct} onClose={() => setAdjustProduct(null)} />}
      {showTransitModal && <AddTransitModal onClose={() => setShowTransitModal(false)} />}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black" style={{ color: DARK }}>Stock & Inventário</h1>
          <p className="text-sm text-gray-500 mt-0.5">Monitorização em tempo real</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowTransitModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border border-purple-200 text-purple-700 hover:bg-purple-50 transition-all">
            <Truck className="w-4 h-4" /> Registar Trânsito
          </button>
          <button onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border hover:bg-gray-50 transition-all text-gray-600">
            <RefreshCw className="w-4 h-4" /> Actualizar
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <KpiCard icon={Package}      label="Total Produtos"   value={totalProducts}         colorClass="bg-purple-600"  onClick={() => setView("all")}        active={view === "all"} />
        <KpiCard icon={CheckCircle2} label="Activos"          value={activeProducts}        colorClass="bg-green-600"   onClick={() => setView("all")}        active={false} />
        <KpiCard icon={XCircle}      label="Esgotados"        value={outOfStock}            colorClass="bg-red-600"     onClick={() => setView("outofstock")} active={view === "outofstock"} />
        <KpiCard icon={AlertTriangle}label="Stock Baixo"      value={lowStock}              colorClass="bg-orange-500"  onClick={() => setView("lowstock")}   active={view === "lowstock"} />
        <KpiCard icon={Truck}        label="Em Trânsito"      value={inTransit}             colorClass="bg-blue-600"    onClick={() => setView("transit")}    active={view === "transit"} />
        <KpiCard icon={Clock}        label="Produtos Parados" value={stoppedProducts.length} colorClass="bg-gray-500"  onClick={() => setView("stopped")}    active={view === "stopped"} />
        <KpiCard icon={BarChart3}    label="Valor Inventário" value={formatKz(totalInventoryValue)} sub="baseado no custo" colorClass="bg-emerald-600" onClick={() => setView("all")} active={false} />
      </div>

      {/* Fluxo Automático — visível apenas na view all */}
      {view === "all" && (
        <div className="bg-gradient-to-r from-slate-800 to-purple-900 rounded-2xl p-5 text-white">
          <h3 className="font-black text-sm mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-yellow-400" /> Fluxo Automatizado do Inventário</h3>
          <div className="flex items-center gap-1 flex-wrap text-xs">
            {[
              "Compra ao Fornecedor", "Produto em Trânsito", "Receção Confirmada",
              "Entrada no Stock", "Sincronização com Loja", "Cliente Compra",
              "Reserva de Stock", "Pagamento Confirmado", "Baixa Automática",
              "Se Stock Mínimo → Alerta", "Se Stock Zero → Esgotado",
            ].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-1">
                <span className="bg-white/10 px-2 py-1 rounded-lg font-semibold">{step}</span>
                {i < arr.length - 1 && <span className="text-yellow-400">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Transit View */}
      {view === "transit" && (
        <div>
          <h2 className="text-lg font-black mb-4" style={{ color: DARK }}>Produtos em Trânsito</h2>
          {loadingTransit ? (
            <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div>
          ) : transitItems.length === 0 ? (
            <div className="bg-white rounded-2xl border p-12 text-center text-gray-400">
              <Truck className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="font-semibold">Nenhuma mercadoria em trânsito.</p>
              <button onClick={() => setShowTransitModal(true)} className="mt-3 text-sm font-bold" style={{ color: P }}>+ Registar agora</button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full text-sm">
                <thead style={{ background: "#F5F3FF" }}>
                  <tr>{["Produto", "Fornecedor", "Qtd.", "Enviado", "Chegada Prevista", "Estado", "Acções"].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {transitItems.map((t: any) => {
                    const prod = t.products as any;
                    const isOverdue = t.expected_at && new Date(t.expected_at) < new Date();
                    return (
                      <tr key={t.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {prod?.main_image && <img src={prod.main_image} alt="" className="w-8 h-8 object-cover rounded-lg" />}
                            <div>
                              <div className="font-semibold text-xs">{prod?.name ?? "—"}</div>
                              <div className="text-[10px] text-gray-400">{prod?.sku}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">{t.supplier ?? "—"}</td>
                        <td className="px-4 py-3 font-bold text-sm" style={{ color: P }}>{t.quantity} un.</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{t.shipped_at ? new Date(t.shipped_at).toLocaleDateString("pt-PT") : "—"}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-bold ${isOverdue ? "text-red-600" : "text-gray-600"}`}>
                            {t.expected_at ? new Date(t.expected_at).toLocaleDateString("pt-PT") : "—"}
                            {isOverdue && <span className="ml-1 text-[10px] bg-red-100 px-1.5 rounded">Atrasado</span>}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${t.status === "Enviado" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button onClick={() => { if (confirm(`Confirmar receção de ${t.quantity} un. de "${prod?.name}"?`)) confirmReceipt.mutate(t); }}
                            disabled={confirmReceipt.isPending}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white disabled:opacity-50"
                            style={{ background: `linear-gradient(135deg, #059669, #10b981)` }}>
                            {confirmReceipt.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />}
                            Confirmar
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Product Stock List (all views except transit) */}
      {view !== "transit" && (
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h2 className="text-lg font-black" style={{ color: DARK }}>
              {view === "lowstock" ? "⚠️ Produtos com Stock Baixo" :
               view === "outofstock" ? "🚫 Produtos Esgotados" :
               view === "stopped" ? `📦 Produtos Parados (+${stoppedDays} dias)` :
               "Todos os Produtos"}
              <span className="text-sm font-normal text-gray-400 ml-2">({filtered.length})</span>
            </h2>
            {view === "stopped" && (
              <select value={stoppedDays} onChange={e => setStoppedDays(parseInt(e.target.value))} className="border rounded-xl px-3 py-2 text-sm outline-none">
                <option value={30}>Parados há 30 dias</option>
                <option value={60}>Parados há 60 dias</option>
                <option value={90}>Parados há 90 dias</option>
              </select>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border p-12 text-center text-gray-400">
              <Package className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="font-semibold">Sem produtos nesta categoria.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead style={{ background: "#F5F3FF" }}>
                    <tr>{["Produto", "SKU", "Stock", "Disponível", "Reservado", "Trânsito", "Mín.", "Localização", "Acções"].map(h => (
                      <th key={h} className="text-left px-3 py-3 font-bold text-xs text-gray-500 whitespace-nowrap">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {filtered.map((p: any) => {
                      const stockStatus = p.stock === 0 ? "out" : p.stock <= (p.min_stock ?? 5) ? "low" : "ok";
                      return (
                        <tr key={p.id} className="border-t hover:bg-gray-50 transition-colors">
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2">
                              {p.main_image
                                ? <img src={p.main_image} alt="" className="w-9 h-9 object-cover rounded-lg shrink-0" />
                                : <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center shrink-0"><Package className="w-4 h-4 text-gray-300" /></div>}
                              <div>
                                <div className="font-semibold text-xs line-clamp-1" style={{ color: DARK }}>{p.name}</div>
                                <div className="text-[10px] text-gray-400">{(p.categories as any)?.name ?? ""}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3 font-mono text-xs text-gray-400">{p.sku ?? "—"}</td>
                          <td className="px-3 py-3">
                            <div className={`flex items-center gap-1 font-black text-sm ${stockStatus === "out" ? "text-red-600" : stockStatus === "low" ? "text-orange-500" : "text-green-600"}`}>
                              {stockStatus !== "ok" && <AlertTriangle className="w-3 h-3" />}
                              {p.stock}
                            </div>
                          </td>
                          <td className="px-3 py-3 text-xs font-semibold text-gray-700">{p.stock_available ?? p.stock}</td>
                          <td className="px-3 py-3 text-xs text-gray-500">{p.stock_reserved ?? 0}</td>
                          <td className="px-3 py-3">
                            {(p.stock_in_transit ?? 0) > 0
                              ? <span className="text-xs font-bold text-blue-600">{p.stock_in_transit}</span>
                              : <span className="text-xs text-gray-300">0</span>}
                          </td>
                          <td className="px-3 py-3 text-xs text-gray-400">{p.min_stock ?? 5}</td>
                          <td className="px-3 py-3 text-xs text-gray-500">{p.warehouse_location ?? "—"}</td>
                          <td className="px-3 py-3">
                            <button onClick={() => setAdjustProduct(p)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-purple-200 text-purple-700 hover:bg-purple-50 whitespace-nowrap">
                              <RefreshCw className="w-3 h-3" /> Ajustar
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Movement Types Legend */}
      <div className="bg-white rounded-2xl border p-4">
        <p className="text-xs font-black text-gray-500 mb-3 uppercase tracking-wide">Tipos de Movimentação de Stock</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Compra / Entrada", color: "bg-green-100 text-green-700" },
            { label: "Venda / Saída", color: "bg-red-100 text-red-700" },
            { label: "Devolução de Cliente", color: "bg-blue-100 text-blue-700" },
            { label: "Ajuste de Inventário", color: "bg-yellow-100 text-yellow-700" },
            { label: "Perda / Produto Danificado", color: "bg-gray-100 text-gray-600" },
          ].map(({ label, color }) => (
            <span key={label} className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${color}`}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
