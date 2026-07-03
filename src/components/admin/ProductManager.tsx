/**
 * 3ADM Admin — Product Manager (Módulo completo com 6 tabs)
 * Tabs: Geral | Preços | Stock | Imagens & Vídeo | Variações | Kit/Combo
 */
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import {
  Plus, Edit2, Trash2, X, Save, Loader2, Package, ToggleLeft, ToggleRight,
  Info, DollarSign, BarChart3, Image, Layers, Gift, Search, ChevronDown,
  ArrowUpDown, History, AlertTriangle, Warehouse, Tag,
} from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { VideoUploader } from "./VideoUploader";

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

// ─── TABS DEFINITION ──────────────────────────────────────────
const TABS = [
  { id: "geral",     label: "Informações Gerais", Icon: Info },
  { id: "precos",    label: "Preços",             Icon: DollarSign },
  { id: "stock",     label: "Stock",              Icon: BarChart3 },
  { id: "imagens",   label: "Imagens & Vídeo",   Icon: Image },
  { id: "variacoes", label: "Variações",          Icon: Layers },
  { id: "kit",       label: "Kit / Combo",        Icon: Gift },
];

// ─── EMPTY FORMS ──────────────────────────────────────────────
const EMPTY_PRODUCT = {
  name: "", slug: "", sku: "", internal_code: "", barcode: "",
  category_id: "", brand_id: "", manufacturer: "", stock_unit: "un",
  short_description: "", description: "", long_desc: "", keywords: "",
  is_active: true, is_featured: false, is_flash: false, is_new: false, is_promotional: false,
  // preços
  cost_price: "", additional_costs: "0", profit_margin: "",
  price: "", old_price: "", wholesale_price: "", min_price: "", tax_rate: "0",
  // stock
  stock: "0", stock_available: "0", stock_reserved: "0", stock_in_transit: "0",
  min_stock: "5", max_stock: "", reorder_point: "", warehouse_location: "",
  // media
  main_image: "", images: [] as string[], video_url: "",
};

// ─── DATA FETCHERS ────────────────────────────────────────────
async function adminGetProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(`id, name, sku, internal_code, barcode, price, old_price, cost_price,
             stock, stock_available, stock_reserved, min_stock, main_image,
             is_active, is_featured, is_flash, is_new, is_promotional,
             category_id, brand_id, warehouse_location, profit_margin,
             categories(name), brands(name), created_at, last_sold_at`)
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

async function adminGetVariations(productId: string) {
  const { data, error } = await supabase
    .from("product_variations")
    .select("*")
    .eq("product_id", productId)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

async function adminGetKitComponents(productId: string) {
  const { data, error } = await supabase
    .from("product_kits")
    .select("id, quantity, component_product_id, products:component_product_id(id, name, sku, main_image, price, stock)")
    .eq("kit_product_id", productId);
  if (error) throw error;
  return data ?? [];
}

async function adminGetStockHistory(productId: string) {
  const { data, error } = await supabase
    .from("stock_movements")
    .select("*, user_profiles(full_name)")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  return data ?? [];
}

// ─── AUTO-CALCULATE SELL PRICE ────────────────────────────────
function calcSellPrice(cost: number, addCosts: number, margin: number, tax: number): number {
  const base = (cost + addCosts) * (1 + margin / 100);
  return Math.round(base * (1 + tax / 100));
}

// ─── TAB: GERAL ───────────────────────────────────────────────
function TabGeral({ form, setForm, categories, brands }: any) {
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));
  const t = (k: string) => () => setForm((p: any) => ({ ...p, [k]: !p[k] }));

  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelCls}>Nome do Produto *</label>
          <input value={form.name} onChange={f("name")} className={inputCls} placeholder="Ex: MikroTik RB750Gr3" />
        </div>
        <div>
          <label className={labelCls}>SKU / Referência</label>
          <input value={form.sku} onChange={f("sku")} className={inputCls} placeholder="MT-RB750GR3" />
        </div>
        <div>
          <label className={labelCls}>Código Interno</label>
          <input value={form.internal_code} onChange={f("internal_code")} className={inputCls} placeholder="INT-001" />
        </div>
        <div>
          <label className={labelCls}>Código de Barras (EAN/UPC)</label>
          <input value={form.barcode} onChange={f("barcode")} className={inputCls} placeholder="5901234123457" />
        </div>
        <div>
          <label className={labelCls}>Slug (URL)</label>
          <input value={form.slug} onChange={f("slug")} className={inputCls} placeholder="auto-gerado se vazio" />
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
        <div>
          <label className={labelCls}>Fabricante</label>
          <input value={form.manufacturer} onChange={f("manufacturer")} className={inputCls} placeholder="Ex: MikroTik" />
        </div>
        <div>
          <label className={labelCls}>Unidade de Medida</label>
          <select value={form.stock_unit} onChange={f("stock_unit")} className={inputCls}>
            {["un", "par", "cx", "pct", "m", "kg", "L"].map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Descrição Curta</label>
          <textarea value={form.short_description} onChange={f("short_description")} rows={2} className={inputCls} placeholder="Resumo em 1-2 frases para listagens..." />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Descrição Completa</label>
          <textarea value={form.description} onChange={f("description")} rows={4} className={inputCls} placeholder="Descrição detalhada do produto..." />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Palavras-chave SEO (separadas por vírgula)</label>
          <input value={form.keywords} onChange={f("keywords")} className={inputCls} placeholder="router, mikrotik, redes, wifi" />
        </div>
      </div>

      <div>
        <p className={labelCls}>Estado e Etiquetas</p>
        <div className="flex flex-wrap gap-3 mt-2">
          {[
            { k: "is_active",      label: "Produto Activo",    color: "green" },
            { k: "is_featured",    label: "Em Destaque",       color: "purple" },
            { k: "is_new",         label: "Produto Novo",      color: "blue" },
            { k: "is_flash",       label: "Flash Deal",        color: "orange" },
            { k: "is_promotional", label: "Promocional",       color: "red" },
          ].map(({ k, label }) => (
            <button key={k} type="button" onClick={t(k)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all
                ${(form as any)[k] ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400 hover:border-gray-300"}`}>
              {(form as any)[k] ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TAB: PREÇOS ─────────────────────────────────────────────
function TabPrecos({ form, setForm }: any) {
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));

  // Auto-calcular preço quando custo/margem/tax muda
  useEffect(() => {
    const cost = parseFloat(form.cost_price) || 0;
    const add = parseFloat(form.additional_costs) || 0;
    const margin = parseFloat(form.profit_margin) || 0;
    const tax = parseFloat(form.tax_rate) || 0;
    if (cost > 0 && margin > 0) {
      const calculated = calcSellPrice(cost, add, margin, tax);
      setForm((p: any) => ({ ...p, price: String(calculated) }));
    }
  }, [form.cost_price, form.additional_costs, form.profit_margin, form.tax_rate]);

  const cost = parseFloat(form.cost_price) || 0;
  const add = parseFloat(form.additional_costs) || 0;
  const margin = parseFloat(form.profit_margin) || 0;
  const tax = parseFloat(form.tax_rate) || 0;
  const sell = parseFloat(form.price) || 0;
  const realMargin = cost > 0 && sell > 0 ? (((sell / (1 + tax / 100)) - cost - add) / (cost + add)) * 100 : 0;

  return (
    <div className="space-y-5">
      {/* Resumo automático */}
      {cost > 0 && sell > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-2xl p-4 flex gap-6 flex-wrap">
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-0.5">Custo Total</div>
            <div className="text-lg font-black text-gray-700">{formatKz(cost + add)}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-0.5">Preço de Venda</div>
            <div className="text-lg font-black" style={{ color: P }}>{formatKz(sell)}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-0.5">Margem Real</div>
            <div className={`text-lg font-black ${realMargin >= 0 ? "text-green-600" : "text-red-600"}`}>{realMargin.toFixed(1)}%</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-0.5">Lucro / Un.</div>
            <div className={`text-lg font-black ${sell - cost - add >= 0 ? "text-green-600" : "text-red-600"}`}>{formatKz(sell / (1 + tax / 100) - cost - add)}</div>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Preço de Custo (Kz)</label>
          <input type="number" value={form.cost_price} onChange={f("cost_price")} className={inputCls} placeholder="0" min="0" />
        </div>
        <div>
          <label className={labelCls}>Custos Adicionais (Kz)</label>
          <input type="number" value={form.additional_costs} onChange={f("additional_costs")} className={inputCls} placeholder="0" min="0" />
          <p className="text-xs text-gray-400 mt-1">Frete, embalagem, etc.</p>
        </div>
        <div>
          <label className={labelCls}>Margem de Lucro (%)</label>
          <input type="number" value={form.profit_margin} onChange={f("profit_margin")} className={inputCls} placeholder="Ex: 30" min="0" step="0.1" />
        </div>
        <div>
          <label className={labelCls}>IVA / Imposto (%)</label>
          <input type="number" value={form.tax_rate} onChange={f("tax_rate")} className={inputCls} placeholder="0" min="0" step="0.1" />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>
            Preço de Venda (Kz) *
            <span className="ml-2 text-[10px] font-normal text-purple-500 normal-case">
              {form.cost_price && form.profit_margin ? "✓ Calculado automaticamente" : "Inserir manualmente"}
            </span>
          </label>
          <input type="number" value={form.price} onChange={f("price")} className={inputCls + " font-bold text-base"} placeholder="0" min="0" />
        </div>

        <div>
          <label className={labelCls}>Preço Promocional (Kz)</label>
          <input type="number" value={form.old_price} onChange={f("old_price")} className={inputCls} placeholder="Deixar vazio se sem promoção" min="0" />
          <p className="text-xs text-gray-400 mt-1">O preço anterior será mostrado riscado.</p>
        </div>
        <div>
          <label className={labelCls}>Preço Atacado (Kz)</label>
          <input type="number" value={form.wholesale_price} onChange={f("wholesale_price")} className={inputCls} placeholder="0" min="0" />
        </div>
        <div>
          <label className={labelCls}>Preço Mínimo Permitido (Kz)</label>
          <input type="number" value={form.min_price} onChange={f("min_price")} className={inputCls} placeholder="0" min="0" />
          <p className="text-xs text-gray-400 mt-1">O sistema não permite venda abaixo deste valor.</p>
        </div>
      </div>
    </div>
  );
}

// ─── TAB: STOCK ───────────────────────────────────────────────
function TabStock({ form, setForm, productId, isEditing }: any) {
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));
  const [showHistory, setShowHistory] = useState(false);

  const { data: history = [] } = useQuery({
    queryKey: ["admin-stock-history", productId],
    queryFn: () => adminGetStockHistory(productId),
    enabled: !!productId && showHistory,
  });

  const stockNum = parseInt(form.stock) || 0;
  const minStockNum = parseInt(form.min_stock) || 0;
  const stockStatus = stockNum === 0 ? "esgotado" : stockNum <= minStockNum ? "baixo" : "ok";

  return (
    <div className="space-y-5">
      {/* Status badge */}
      <div className={`flex items-center gap-3 p-3 rounded-xl text-sm font-bold
        ${stockStatus === "esgotado" ? "bg-red-50 text-red-700 border border-red-200"
          : stockStatus === "baixo" ? "bg-orange-50 text-orange-700 border border-orange-200"
          : "bg-green-50 text-green-700 border border-green-200"}`}>
        <AlertTriangle className="w-4 h-4 shrink-0" />
        {stockStatus === "esgotado" ? "Produto Esgotado — Será marcado como 'Sem Stock' na loja"
          : stockStatus === "baixo" ? `Stock Baixo — ${stockNum} un. restantes (mínimo: ${minStockNum})`
          : `Stock OK — ${stockNum} unidades disponíveis`}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Stock Actual (total)</label>
          <input type="number" value={form.stock} onChange={f("stock")} className={inputCls + " font-bold"} placeholder="0" min="0" />
        </div>
        <div>
          <label className={labelCls}>Stock Disponível</label>
          <input type="number" value={form.stock_available} onChange={f("stock_available")} className={inputCls} placeholder="0" min="0" />
          <p className="text-xs text-gray-400 mt-1">= Total − Reservado</p>
        </div>
        <div>
          <label className={labelCls}>Stock Reservado</label>
          <input type="number" value={form.stock_reserved} onChange={f("stock_reserved")} className={inputCls} placeholder="0" min="0" />
          <p className="text-xs text-gray-400 mt-1">Pedidos pendentes</p>
        </div>
        <div>
          <label className={labelCls}>Em Trânsito</label>
          <input type="number" value={form.stock_in_transit} onChange={f("stock_in_transit")} className={inputCls} placeholder="0" min="0" />
        </div>
        <div>
          <label className={labelCls}>Stock Mínimo (alerta)</label>
          <input type="number" value={form.min_stock} onChange={f("min_stock")} className={inputCls} placeholder="5" min="0" />
        </div>
        <div>
          <label className={labelCls}>Stock Máximo</label>
          <input type="number" value={form.max_stock} onChange={f("max_stock")} className={inputCls} placeholder="Ilimitado" min="0" />
        </div>
        <div>
          <label className={labelCls}>Ponto de Reposição</label>
          <input type="number" value={form.reorder_point} onChange={f("reorder_point")} className={inputCls} placeholder="Ex: 10" min="0" />
          <p className="text-xs text-gray-400 mt-1">Sugere encomenda ao fornecedor</p>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Localização no Armazém</label>
          <input value={form.warehouse_location} onChange={f("warehouse_location")} className={inputCls} placeholder="Ex: Corredor A / Prateleira 3 / Caixa 2" />
        </div>
      </div>

      {/* Histórico de movimentações */}
      {isEditing && (
        <div>
          <button
            type="button"
            onClick={() => setShowHistory(v => !v)}
            className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary transition-colors"
          >
            <History className="w-4 h-4" />
            {showHistory ? "Ocultar" : "Ver"} Histórico de Movimentos
            <ChevronDown className={`w-3 h-3 transition-transform ${showHistory ? "rotate-180" : ""}`} />
          </button>

          {showHistory && (
            <div className="mt-3 border rounded-xl overflow-hidden">
              {history.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">Sem movimentos registados.</div>
              ) : (
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      {["Tipo", "Qtd.", "Antes", "Depois", "Ref.", "Utilizador", "Data"].map(h => (
                        <th key={h} className="text-left px-3 py-2 font-bold text-gray-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((m: any) => (
                      <tr key={m.id} className="border-t hover:bg-gray-50">
                        <td className="px-3 py-2">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            ["entrada","compra","devolucao"].includes(m.type)
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}>{m.type}</span>
                        </td>
                        <td className="px-3 py-2 font-bold">{m.qty}</td>
                        <td className="px-3 py-2 text-gray-400">{m.qty_before}</td>
                        <td className="px-3 py-2 font-bold" style={{ color: P }}>{m.qty_after}</td>
                        <td className="px-3 py-2 text-gray-400 font-mono">{m.reference ?? m.document_ref ?? "—"}</td>
                        <td className="px-3 py-2 text-gray-500">{m.user_profiles?.full_name ?? "Sistema"}</td>
                        <td className="px-3 py-2 text-gray-400">{new Date(m.created_at).toLocaleDateString("pt-PT")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── TAB: IMAGENS & VÍDEO ─────────────────────────────────────
function TabImagens({ form, setForm }: any) {
  const addGalleryImage = (url: string) => {
    setForm((p: any) => ({ ...p, images: [...(p.images ?? []), url] }));
  };

  const removeGalleryImage = (idx: number) => {
    setForm((p: any) => ({ ...p, images: (p.images ?? []).filter((_: string, i: number) => i !== idx) }));
  };

  return (
    <div className="space-y-6">
      <div>
        <label className={labelCls}>Imagem Principal</label>
        <ImageUploader
          value={form.main_image}
          onChange={(url) => setForm((p: any) => ({ ...p, main_image: url }))}
        />
      </div>

      <div>
        <label className={labelCls}>Galeria de Imagens</label>
        <p className="text-xs text-gray-400 mb-3">Adicione imagens adicionais para a galeria do produto.</p>
        {(form.images ?? []).length > 0 && (
          <div className="flex flex-wrap gap-3 mb-3">
            {(form.images ?? []).map((url: string, idx: number) => (
              <div key={idx} className="relative group">
                <img src={url} alt="" className="w-20 h-20 object-cover rounded-xl border-2 border-purple-100" />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(idx)}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
                <span className="text-[10px] text-gray-400 block text-center mt-1">#{idx + 1}</span>
              </div>
            ))}
          </div>
        )}
        <ImageUploader value="" onChange={addGalleryImage} folder="products/gallery" />
      </div>

      <div>
        <label className={labelCls}>Vídeo do Produto</label>
        <p className="text-xs text-gray-400 mb-3">MP4, WebM ou URL do YouTube/Vimeo · Máx. 100 MB</p>
        <VideoUploader
          value={form.video_url}
          onChange={(url) => setForm((p: any) => ({ ...p, video_url: url }))}
        />
      </div>
    </div>
  );
}

// ─── TAB: VARIAÇÕES ───────────────────────────────────────────
function TabVariacoes({ productId, isEditing }: any) {
  const qc = useQueryClient();
  const [newVar, setNewVar] = useState({ attribute_name: "Cor", attribute_value: "", sku: "", price: "", stock: "0", image_url: "" });
  const [editingVar, setEditingVar] = useState<any>(null);

  const { data: variations = [], isLoading } = useQuery({
    queryKey: ["admin-variations", productId],
    queryFn: () => adminGetVariations(productId),
    enabled: !!productId && isEditing,
  });

  const saveVar = useMutation({
    mutationFn: async (v: any) => {
      const payload = {
        product_id: productId,
        attribute_name: v.attribute_name,
        attribute_value: v.attribute_value,
        sku: v.sku || null,
        price: v.price ? parseFloat(v.price) : null,
        stock: parseInt(v.stock) || 0,
        image_url: v.image_url || null,
      };
      if (v.id) {
        const { error } = await supabase.from("product_variations").update(payload).eq("id", v.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("product_variations").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-variations", productId] });
      toast.success("Variação guardada!");
      setNewVar({ attribute_name: "Cor", attribute_value: "", sku: "", price: "", stock: "0", image_url: "" });
      setEditingVar(null);
    },
    onError: (e: any) => toast.error(e.message),
  });

  const delVar = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_variations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-variations", productId] });
      toast.success("Variação eliminada");
    },
  });

  if (!isEditing) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
        <Layers className="w-10 h-10 mb-3 opacity-20" />
        <p className="font-semibold">Guarde o produto primeiro para adicionar variações.</p>
      </div>
    );
  }

  const ATTR_NAMES = ["Cor", "Tamanho", "Material", "Capacidade", "Modelo", "Voltagem"];
  const VarForm = ({ v, setV, onSave, onCancel }: any) => (
    <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div>
          <label className={labelCls}>Atributo</label>
          <select value={v.attribute_name} onChange={e => setV((p: any) => ({ ...p, attribute_name: e.target.value }))} className={inputCls}>
            {ATTR_NAMES.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Valor *</label>
          <input value={v.attribute_value} onChange={e => setV((p: any) => ({ ...p, attribute_value: e.target.value }))} className={inputCls} placeholder="Ex: Vermelho" />
        </div>
        <div>
          <label className={labelCls}>SKU</label>
          <input value={v.sku} onChange={e => setV((p: any) => ({ ...p, sku: e.target.value }))} className={inputCls} placeholder="opcional" />
        </div>
        <div>
          <label className={labelCls}>Preço (Kz)</label>
          <input type="number" value={v.price} onChange={e => setV((p: any) => ({ ...p, price: e.target.value }))} className={inputCls} placeholder="Herda do produto" />
        </div>
        <div>
          <label className={labelCls}>Stock</label>
          <input type="number" value={v.stock} onChange={e => setV((p: any) => ({ ...p, stock: e.target.value }))} className={inputCls} placeholder="0" />
        </div>
        <div>
          <label className={labelCls}>URL da Imagem</label>
          <input value={v.image_url} onChange={e => setV((p: any) => ({ ...p, image_url: e.target.value }))} className={inputCls} placeholder="https://..." />
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => onSave(v)} disabled={!v.attribute_value}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-bold disabled:opacity-50"
          style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Save className="w-3.5 h-3.5" /> Guardar
        </button>
        {onCancel && <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl border text-sm">Cancelar</button>}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-bold text-gray-600 mb-3">Nova Variação</p>
        <VarForm v={newVar} setV={setNewVar} onSave={(v: any) => saveVar.mutate(v)} />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-6"><Loader2 className="w-6 h-6 animate-spin" style={{ color: P }} /></div>
      ) : variations.length > 0 ? (
        <div className="border rounded-xl overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-gray-50">
              <tr>{["Atributo", "Valor", "SKU", "Preço", "Stock", ""].map(h => (
                <th key={h} className="text-left px-3 py-2 font-bold text-gray-500">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {variations.map((v: any) => (
                editingVar?.id === v.id ? (
                  <tr key={v.id} className="border-t">
                    <td colSpan={6} className="p-3">
                      <VarForm v={editingVar} setV={setEditingVar} onSave={(vv: any) => saveVar.mutate(vv)} onCancel={() => setEditingVar(null)} />
                    </td>
                  </tr>
                ) : (
                  <tr key={v.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium text-gray-600">{v.attribute_name}</td>
                    <td className="px-3 py-2 font-bold">{v.attribute_value}</td>
                    <td className="px-3 py-2 font-mono text-gray-400">{v.sku ?? "—"}</td>
                    <td className="px-3 py-2 font-bold" style={{ color: P }}>{v.price ? formatKz(v.price) : "Herdado"}</td>
                    <td className="px-3 py-2">
                      <span className={`font-bold ${v.stock === 0 ? "text-red-600" : v.stock < 5 ? "text-orange-500" : "text-green-600"}`}>{v.stock} un.</span>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => setEditingVar({ ...v, price: v.price ? String(v.price) : "", stock: String(v.stock) })}
                          className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => { if (confirm("Eliminar variação?")) delVar.mutate(v.id); }}
                          className="w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400 text-sm border rounded-xl">
          <Layers className="w-8 h-8 mx-auto mb-2 opacity-20" />
          Sem variações. Adicione acima.
        </div>
      )}
    </div>
  );
}

// ─── TAB: KIT / COMBO ─────────────────────────────────────────
function TabKit({ productId, isEditing, allProducts }: any) {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [qty, setQty] = useState(1);
  const [selectedId, setSelectedId] = useState("");

  const { data: components = [], isLoading } = useQuery({
    queryKey: ["admin-kit-components", productId],
    queryFn: () => adminGetKitComponents(productId),
    enabled: !!productId && isEditing,
  });

  const addComponent = useMutation({
    mutationFn: async () => {
      if (!selectedId) throw new Error("Seleccione um produto.");
      const { error } = await supabase.from("product_kits").insert({
        kit_product_id: productId,
        component_product_id: selectedId,
        quantity: qty,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-kit-components", productId] });
      toast.success("Componente adicionado!");
      setSelectedId(""); setQty(1); setSearch("");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const removeComponent = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_kits").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-kit-components", productId] });
      toast.success("Componente removido");
    },
  });

  if (!isEditing) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
        <Gift className="w-10 h-10 mb-3 opacity-20" />
        <p className="font-semibold">Guarde o produto primeiro para criar um kit.</p>
      </div>
    );
  }

  const filteredProducts = (allProducts ?? []).filter((p: any) =>
    p.id !== productId &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku ?? "").toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-sm text-blue-700">
        <strong>Kit / Combo:</strong> Ao vender este produto como kit, o sistema desconta automaticamente o stock de cada componente.
      </div>

      {/* Adicionar componente */}
      <div className="border rounded-xl p-4 space-y-3">
        <p className="text-sm font-bold text-gray-600">Adicionar Componente</p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setSelectedId(""); }}
            placeholder="Pesquisar produto por nome ou SKU..."
            className={inputCls + " pl-9"}
          />
        </div>
        {search && filteredProducts.length > 0 && (
          <div className="border rounded-xl overflow-hidden max-h-40 overflow-y-auto">
            {filteredProducts.slice(0, 6).map((p: any) => (
              <button key={p.id} type="button"
                onClick={() => { setSelectedId(p.id); setSearch(p.name); }}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-purple-50 transition-colors text-left ${selectedId === p.id ? "bg-purple-50" : ""}`}>
                {p.main_image && <img src={p.main_image} alt="" className="w-8 h-8 rounded-lg object-cover shrink-0" />}
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-xs text-gray-400">{p.sku} · {formatKz(p.price)} · {p.stock} un.</div>
                </div>
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-3 items-end">
          <div className="w-32">
            <label className={labelCls}>Quantidade</label>
            <input type="number" value={qty} onChange={e => setQty(parseInt(e.target.value) || 1)} className={inputCls} min={1} />
          </div>
          <button type="button" onClick={() => addComponent.mutate()}
            disabled={!selectedId || addComponent.isPending}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-bold disabled:opacity-40"
            style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            <Plus className="w-4 h-4" /> Adicionar ao Kit
          </button>
        </div>
      </div>

      {/* Lista de componentes */}
      {isLoading ? (
        <div className="flex justify-center py-4"><Loader2 className="w-6 h-6 animate-spin" style={{ color: P }} /></div>
      ) : components.length > 0 ? (
        <div className="border rounded-xl overflow-hidden">
          <div className="bg-gray-50 px-4 py-2 text-xs font-bold text-gray-500 border-b">
            Componentes do Kit ({components.length})
          </div>
          {components.map((c: any) => {
            const prod = c.products as any;
            return (
              <div key={c.id} className="flex items-center gap-4 px-4 py-3 border-t hover:bg-gray-50">
                {prod?.main_image && <img src={prod.main_image} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />}
                <div className="flex-1">
                  <div className="font-semibold text-sm">{prod?.name ?? "—"}</div>
                  <div className="text-xs text-gray-400">{prod?.sku} · {formatKz(prod?.price)}</div>
                </div>
                <div className="text-center px-3">
                  <div className="text-xs text-gray-400">Qtd.</div>
                  <div className="text-lg font-black" style={{ color: P }}>×{c.quantity}</div>
                </div>
                <div className="text-center px-3">
                  <div className="text-xs text-gray-400">Stock</div>
                  <div className={`text-sm font-bold ${(prod?.stock ?? 0) === 0 ? "text-red-500" : "text-green-600"}`}>{prod?.stock ?? 0} un.</div>
                </div>
                <button type="button" onClick={() => { if (confirm("Remover do kit?")) removeComponent.mutate(c.id); }}
                  className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400 text-sm border rounded-xl">
          <Gift className="w-8 h-8 mx-auto mb-2 opacity-20" />
          Kit vazio. Adicione componentes acima.
        </div>
      )}
    </div>
  );
}

// ─── PRODUCT FORM MODAL ────────────────────────────────────────
function ProductForm({ initial, onClose }: { initial?: any; onClose: () => void }) {
  const qc = useQueryClient();
  const [activeTab, setActiveTab] = useState("geral");

  const [form, setForm] = useState(() => {
    if (!initial) return EMPTY_PRODUCT;
    return {
      ...EMPTY_PRODUCT,
      ...initial,
      price: String(initial.price ?? ""),
      old_price: initial.old_price ? String(initial.old_price) : "",
      cost_price: initial.cost_price ? String(initial.cost_price) : "",
      additional_costs: initial.additional_costs ? String(initial.additional_costs) : "0",
      profit_margin: initial.profit_margin ? String(initial.profit_margin) : "",
      wholesale_price: initial.wholesale_price ? String(initial.wholesale_price) : "",
      min_price: initial.min_price ? String(initial.min_price) : "",
      tax_rate: initial.tax_rate ? String(initial.tax_rate) : "0",
      stock: String(initial.stock ?? "0"),
      stock_available: String(initial.stock_available ?? initial.stock ?? "0"),
      stock_reserved: String(initial.stock_reserved ?? "0"),
      stock_in_transit: String(initial.stock_in_transit ?? "0"),
      min_stock: String(initial.min_stock ?? "5"),
      max_stock: initial.max_stock ? String(initial.max_stock) : "",
      reorder_point: initial.reorder_point ? String(initial.reorder_point) : "",
      keywords: Array.isArray(initial.keywords) ? initial.keywords.join(", ") : (initial.tags ?? []).join(", "),
      images: initial.images ?? [],
      video_url: initial.video_url ?? "",
    };
  });

  const { data: categories = [] } = useQuery({ queryKey: ["admin-cats"], queryFn: adminGetCategories });
  const { data: brands = [] } = useQuery({ queryKey: ["admin-brands"], queryFn: adminGetBrands });
  const { data: allProducts = [] } = useQuery({ queryKey: ["admin-products"], queryFn: adminGetProducts });

  const save = useMutation({
    mutationFn: async () => {
      const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      const keywords = form.keywords ? form.keywords.split(",").map((s: string) => s.trim()).filter(Boolean) : [];
      const payload: any = {
        name: form.name, slug,
        sku: form.sku || null, internal_code: form.internal_code || null, barcode: form.barcode || null,
        category_id: form.category_id || null, brand_id: form.brand_id || null,
        manufacturer: form.manufacturer || null, stock_unit: form.stock_unit,
        short_description: form.short_description || null,
        description: form.description || null, long_desc: form.long_desc || null,
        keywords, tags: keywords,
        is_active: form.is_active, is_featured: form.is_featured, is_flash: form.is_flash,
        is_new: form.is_new, is_promotional: form.is_promotional,
        // preços
        price: parseFloat(form.price) || 0,
        old_price: form.old_price ? parseFloat(form.old_price) : null,
        cost_price: form.cost_price ? parseFloat(form.cost_price) : null,
        additional_costs: parseFloat(form.additional_costs) || 0,
        profit_margin: form.profit_margin ? parseFloat(form.profit_margin) : null,
        wholesale_price: form.wholesale_price ? parseFloat(form.wholesale_price) : null,
        min_price: form.min_price ? parseFloat(form.min_price) : null,
        tax_rate: parseFloat(form.tax_rate) || 0,
        // stock
        stock: parseInt(form.stock) || 0,
        stock_available: parseInt(form.stock_available) || 0,
        stock_reserved: parseInt(form.stock_reserved) || 0,
        stock_in_transit: parseInt(form.stock_in_transit) || 0,
        min_stock: parseInt(form.min_stock) || 5,
        max_stock: form.max_stock ? parseInt(form.max_stock) : null,
        reorder_point: form.reorder_point ? parseInt(form.reorder_point) : null,
        warehouse_location: form.warehouse_location || null,
        // media
        main_image: form.main_image || null,
        images: form.images ?? [],
        video_url: form.video_url || null,
        updated_at: new Date().toISOString(),
      };

      if (initial?.id) {
        const { error } = await supabase.from("products").update(payload).eq("id", initial.id);
        if (error) throw error;
        // Registar movimento se stock mudou
        if (parseInt(form.stock) !== initial.stock) {
          await supabase.from("stock_movements").insert({
            product_id: initial.id,
            type: "ajuste",
            qty: Math.abs(parseInt(form.stock) - initial.stock),
            qty_before: initial.stock,
            qty_after: parseInt(form.stock),
            note: "Ajuste manual pelo admin",
          });
        }
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast.success(initial ? "Produto actualizado!" : "Produto criado!");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="bg-white rounded-2xl w-full max-w-3xl my-4 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <div>
            <h2 className="text-white font-black text-lg">{initial ? "Editar Produto" : "Novo Produto"}</h2>
            {initial?.sku && <p className="text-white/60 text-xs mt-0.5">SKU: {initial.sku}</p>}
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b overflow-x-auto">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition-all shrink-0
                ${activeTab === id ? "border-purple-600 text-purple-700" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {activeTab === "geral"     && <TabGeral form={form} setForm={setForm} categories={categories} brands={brands} />}
          {activeTab === "precos"    && <TabPrecos form={form} setForm={setForm} />}
          {activeTab === "stock"     && <TabStock form={form} setForm={setForm} productId={initial?.id} isEditing={!!initial} />}
          {activeTab === "imagens"   && <TabImagens form={form} setForm={setForm} />}
          {activeTab === "variacoes" && <TabVariacoes productId={initial?.id} isEditing={!!initial} />}
          {activeTab === "kit"       && <TabKit productId={initial?.id} isEditing={!!initial} allProducts={allProducts} />}
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 p-5 border-t bg-gray-50 rounded-b-2xl">
          <button onClick={() => save.mutate()} disabled={save.isPending || !form.name}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {initial ? "Guardar Alterações" : "Criar Produto"}
          </button>
          <button onClick={onClose} className="px-6 py-3 rounded-xl border text-sm font-bold hover:bg-gray-100">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN PRODUCT LIST ─────────────────────────────────────────
export function ProductManager() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive" | "lowstock" | "outofstock">("all");
  const [sortBy, setSortBy] = useState<"name" | "stock" | "price" | "created">("created");

  const { data: products = [], isLoading } = useQuery({ queryKey: ["admin-products"], queryFn: adminGetProducts });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").update({ is_active: false }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast.success("Produto desactivado");
    },
  });

  const toggle = useMutation({
    mutationFn: ({ id, active }: any) => supabase.from("products").update({ is_active: !active }).eq("id", id).then(r => { if (r.error) throw r.error; }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-products"] }); qc.invalidateQueries({ queryKey: ["products"] }); },
  });

  // Stats
  const stats = {
    total: products.length,
    active: products.filter((p: any) => p.is_active).length,
    inactive: products.filter((p: any) => !p.is_active).length,
    outOfStock: products.filter((p: any) => p.stock === 0).length,
    lowStock: products.filter((p: any) => p.stock > 0 && p.stock <= (p.min_stock ?? 5)).length,
  };

  const filtered = products
    .filter((p: any) => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku ?? "").toLowerCase().includes(search.toLowerCase()) || (p.internal_code ?? "").toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        filterStatus === "all" ? true :
        filterStatus === "active" ? p.is_active :
        filterStatus === "inactive" ? !p.is_active :
        filterStatus === "lowstock" ? (p.stock > 0 && p.stock <= (p.min_stock ?? 5)) :
        filterStatus === "outofstock" ? p.stock === 0 : true;
      return matchSearch && matchStatus;
    })
    .sort((a: any, b: any) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "stock") return a.stock - b.stock;
      if (sortBy === "price") return a.price - b.price;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div>
      {(showForm || editing) && (
        <ProductForm initial={editing} onClose={() => { setShowForm(false); setEditing(null); }} />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Produtos</h1>
          <p className="text-sm text-gray-500 mt-0.5">{products.length} produtos no catálogo</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-black shadow-lg"
          style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Plus className="w-4 h-4" /> Novo Produto
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
        {[
          { label: "Total", value: stats.total, color: "bg-purple-100 text-purple-700", filter: "all" },
          { label: "Activos", value: stats.active, color: "bg-green-100 text-green-700", filter: "active" },
          { label: "Inactivos", value: stats.inactive, color: "bg-gray-100 text-gray-600", filter: "inactive" },
          { label: "Stock Baixo", value: stats.lowStock, color: "bg-orange-100 text-orange-700", filter: "lowstock" },
          { label: "Esgotados", value: stats.outOfStock, color: "bg-red-100 text-red-700", filter: "outofstock" },
        ].map(({ label, value, color, filter }) => (
          <button key={filter} onClick={() => setFilterStatus(filter as any)}
            className={`p-3 rounded-xl text-left border-2 transition-all ${filterStatus === filter ? "border-primary shadow-sm" : "border-transparent"} ${color}`}>
            <div className="text-xl font-black">{value}</div>
            <div className="text-xs font-semibold opacity-80">{label}</div>
          </button>
        ))}
      </div>

      {/* Search + Sort */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar por nome, SKU ou código interno..."
            className="w-full border rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary" />
        </div>
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-gray-400" />
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-primary bg-white">
            <option value="created">Mais recentes</option>
            <option value="name">Nome A→Z</option>
            <option value="stock">Stock (↑)</option>
            <option value="price">Preço (↑)</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: "#F5F3FF" }}>
                <tr>
                  {["Produto", "SKU / Cód.", "Preço / Custo", "Stock", "Localização", "Estado", "Acções"].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p: any) => {
                  const stockStatus = p.stock === 0 ? "out" : p.stock <= (p.min_stock ?? 5) ? "low" : "ok";
                  return (
                    <tr key={p.id} className="border-t hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {p.main_image
                            ? <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded-lg shrink-0 border" />
                            : <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0"><Package className="w-5 h-5 text-gray-300" /></div>}
                          <div>
                            <div className="font-bold text-xs line-clamp-1" style={{ color: DARK }}>{p.name}</div>
                            <div className="flex gap-1 mt-0.5 flex-wrap">
                              {p.is_featured && <span className="text-[10px] px-1.5 rounded" style={{ background: "#F5F0FF", color: P }}>Destaque</span>}
                              {p.is_flash && <span className="text-[10px] px-1.5 rounded bg-amber-50 text-amber-700">Flash</span>}
                              {p.is_new && <span className="text-[10px] px-1.5 rounded bg-blue-50 text-blue-600">Novo</span>}
                              {p.is_promotional && <span className="text-[10px] px-1.5 rounded bg-red-50 text-red-600">Promo</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-mono text-xs text-gray-600">{p.sku ?? "—"}</div>
                        {p.internal_code && <div className="font-mono text-[10px] text-gray-400">{p.internal_code}</div>}
                        {p.barcode && <div className="font-mono text-[10px] text-gray-300"><Tag className="w-2.5 h-2.5 inline mr-0.5" />{p.barcode}</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-xs" style={{ color: P }}>{formatKz(p.price)}</div>
                        {p.old_price && <div className="text-[11px] text-gray-400 line-through">{formatKz(p.old_price)}</div>}
                        {p.cost_price && <div className="text-[10px] text-gray-400">Custo: {formatKz(p.cost_price)}</div>}
                        {p.profit_margin && <div className="text-[10px] text-green-600">Margem: {p.profit_margin}%</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className={`text-xs font-bold flex items-center gap-1 ${stockStatus === "out" ? "text-red-600" : stockStatus === "low" ? "text-orange-500" : "text-green-600"}`}>
                          {stockStatus === "out" && <AlertTriangle className="w-3 h-3" />}
                          {p.stock} un.
                        </div>
                        {p.stock_reserved > 0 && <div className="text-[10px] text-gray-400">{p.stock_reserved} reserv.</div>}
                        {stockStatus === "out" && <span className="text-[10px] bg-red-100 text-red-600 px-1.5 rounded font-bold">Esgotado</span>}
                        {stockStatus === "low" && <span className="text-[10px] bg-orange-100 text-orange-600 px-1.5 rounded font-bold">Stock Baixo</span>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Warehouse className="w-3 h-3 text-gray-300" />
                          {p.warehouse_location ?? <span className="text-gray-300">—</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => toggle.mutate({ id: p.id, active: p.is_active })}
                          className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${p.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {p.is_active ? "Activo" : "Inactivo"}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button onClick={() => setEditing(p)}
                            className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-all" title="Editar">
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => { if (confirm(`Desactivar "${p.name}"?`)) del.mutate(p.id); }}
                            className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all" title="Desactivar">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-12 text-center text-gray-400">
                <Package className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p className="font-semibold">Nenhum produto encontrado.</p>
                <button onClick={() => setShowForm(true)} className="mt-3 text-sm font-bold hover:underline" style={{ color: P }}>
                  + Criar primeiro produto
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
