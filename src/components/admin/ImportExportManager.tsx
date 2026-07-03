/**
 * 3ADM Admin — Product Import/Export Manager
 * Fase 2: Importação (Excel/CSV) + Exportação (Excel/CSV/PDF) + Lotes & Séries
 */
import { useState, useRef, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import {
  Upload, Download, FileSpreadsheet, FileText, AlertTriangle,
  CheckCircle2, XCircle, Loader2, Eye, ChevronDown, ChevronRight,
  Package, Plus, Trash2, Edit2, X, Save, Calendar, Hash, Layers,
  RefreshCw, Filter, BarChart3,
} from "lucide-react";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const inputCls = "w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white";
const labelCls = "block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide";

// ─── TYPES ────────────────────────────────────────────────────
interface ImportRow {
  row: number;
  name?: string;
  sku?: string;
  barcode?: string;
  price?: number;
  cost_price?: number;
  stock?: number;
  category?: string;
  brand?: string;
  description?: string;
  min_stock?: number;
  is_active?: boolean;
  status: "ok" | "warning" | "error";
  errors: string[];
  warnings: string[];
  isNew?: boolean;
}

// ─── IMPORT TEMPLATE ─────────────────────────────────────────
const IMPORT_TEMPLATE_HEADERS = [
  "nome*", "sku*", "codigo_barras", "codigo_interno",
  "preco_venda*", "preco_custo", "preco_promocional", "preco_atacado",
  "margem_lucro", "stock*", "stock_minimo",
  "categoria", "marca", "fabricante", "unidade_medida",
  "descricao_curta", "descricao_completa", "palavras_chave",
  "localizacao_armazem", "imagem_url",
  "ativo", "destaque", "novo", "flash",
];

function downloadTemplate() {
  const wb = XLSX.utils.book_new();
  const exampleData = [
    IMPORT_TEMPLATE_HEADERS,
    [
      "MikroTik RB750Gr3", "MT-RB750GR3", "5901234123457", "INT-001",
      "85000", "45000", "", "70000",
      "30", "10", "5",
      "Redes", "MikroTik", "MikroTik", "un",
      "Router profissional para redes empresariais", "Descrição completa aqui...", "router,redes,mikrotik",
      "Corredor A / Prateleira 2", "https://exemplo.com/imagem.jpg",
      "SIM", "SIM", "NÃO", "NÃO",
    ],
  ];
  const ws = XLSX.utils.aoa_to_sheet(exampleData);
  // Style header row
  ws["!cols"] = IMPORT_TEMPLATE_HEADERS.map(() => ({ wch: 20 }));
  XLSX.utils.book_append_sheet(wb, ws, "Produtos");
  XLSX.writeFile(wb, "template_importacao_produtos_3ADM.xlsx");
  toast.success("Template descarregado!");
}

// ─── PARSE & VALIDATE IMPORT FILE ────────────────────────────
function parseAndValidate(rows: any[]): ImportRow[] {
  return rows.map((row, idx) => {
    const errors: string[] = [];
    const warnings: string[] = [];

    const name = String(row["nome*"] || row["nome"] || row["name"] || "").trim();
    const sku = String(row["sku*"] || row["sku"] || "").trim();
    const price = parseFloat(row["preco_venda*"] || row["preco_venda"] || row["price"] || "0");
    const stock = parseInt(row["stock*"] || row["stock"] || "0");

    if (!name) errors.push("Nome obrigatório");
    if (!sku) errors.push("SKU obrigatório");
    if (!price || price <= 0) errors.push("Preço de venda obrigatório e > 0");
    if (isNaN(stock)) warnings.push("Stock inválido, será assumido 0");

    const cost = parseFloat(row["preco_custo"] || "0");
    if (cost > 0 && price > 0 && cost > price) warnings.push("Preço de custo maior que preço de venda");
    if (!row["categoria"]) warnings.push("Sem categoria definida");

    return {
      row: idx + 2,
      name: name || undefined,
      sku: sku || undefined,
      barcode: String(row["codigo_barras"] || "").trim() || undefined,
      internal_code: String(row["codigo_interno"] || "").trim() || undefined,
      price: price || undefined,
      cost_price: cost || undefined,
      old_price: parseFloat(row["preco_promocional"] || "0") || undefined,
      wholesale_price: parseFloat(row["preco_atacado"] || "0") || undefined,
      profit_margin: parseFloat(row["margem_lucro"] || "0") || undefined,
      stock: isNaN(stock) ? 0 : stock,
      stock_available: isNaN(stock) ? 0 : stock,
      min_stock: parseInt(row["stock_minimo"] || "5") || 5,
      category_name: String(row["categoria"] || "").trim() || undefined,
      brand_name: String(row["marca"] || "").trim() || undefined,
      manufacturer: String(row["fabricante"] || "").trim() || undefined,
      stock_unit: String(row["unidade_medida"] || "un").trim() || "un",
      short_description: String(row["descricao_curta"] || "").trim() || undefined,
      description: String(row["descricao_completa"] || "").trim() || undefined,
      keywords: String(row["palavras_chave"] || "").trim() || undefined,
      warehouse_location: String(row["localizacao_armazem"] || "").trim() || undefined,
      main_image: String(row["imagem_url"] || "").trim() || undefined,
      is_active: !["NAO", "NÃO", "NO", "0", "FALSE", "false"].includes(String(row["ativo"] || "SIM").trim().toUpperCase()),
      is_featured: ["SIM", "YES", "1", "TRUE", "true"].includes(String(row["destaque"] || "NÃO").trim().toUpperCase()),
      is_new: ["SIM", "YES", "1", "TRUE", "true"].includes(String(row["novo"] || "NÃO").trim().toUpperCase()),
      is_flash: ["SIM", "YES", "1", "TRUE", "true"].includes(String(row["flash"] || "NÃO").trim().toUpperCase()),
      status: errors.length > 0 ? "error" : warnings.length > 0 ? "warning" : "ok",
      errors,
      warnings,
    } as ImportRow;
  });
}

// ─── IMPORT COMPONENT ─────────────────────────────────────────
export function ProductImporter() {
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [fileName, setFileName] = useState("");
  const [step, setStep] = useState<"idle" | "preview" | "importing" | "done">("idle");
  const [importMode, setImportMode] = useState<"create" | "update" | "both">("both");
  const [progress, setProgress] = useState({ done: 0, total: 0, errors: 0 });
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["admin-cats"],
    queryFn: async () => { const { data } = await supabase.from("categories").select("id, name"); return data ?? []; },
  });
  const { data: brands = [] } = useQuery({
    queryKey: ["admin-brands"],
    queryFn: async () => { const { data } = await supabase.from("brands").select("id, name"); return data ?? []; },
  });

  const handleFile = useCallback((file: File) => {
    setFileName(file.name);
    const ext = file.name.split(".").pop()?.toLowerCase();

    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => {
          setRows(parseAndValidate(result.data as any[]));
          setStep("preview");
        },
        error: (err) => toast.error(`Erro ao ler CSV: ${err.message}`),
      });
    } else if (ext === "xlsx" || ext === "xls") {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wb = XLSX.read(e.target?.result, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws);
        setRows(parseAndValidate(data as any[]));
        setStep("preview");
      };
      reader.readAsArrayBuffer(file);
    } else {
      toast.error("Formato não suportado. Use .xlsx, .xls ou .csv");
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const doImport = useMutation({
    mutationFn: async () => {
      const validRows = rows.filter(r => r.status !== "error");
      setProgress({ done: 0, total: validRows.length, errors: 0 });
      setStep("importing");

      let done = 0, errors = 0;

      for (const row of validRows) {
        try {
          // Resolve category and brand IDs
          let category_id = null;
          let brand_id = null;
          if ((row as any).category_name) {
            const cat = categories.find((c: any) => c.name.toLowerCase() === (row as any).category_name.toLowerCase());
            if (cat) category_id = cat.id;
          }
          if ((row as any).brand_name) {
            const br = brands.find((b: any) => b.name.toLowerCase() === (row as any).brand_name.toLowerCase());
            if (br) brand_id = br.id;
          }

          const slug = (row.name ?? "").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
          const keywords = (row as any).keywords ? (row as any).keywords.split(",").map((s: string) => s.trim()).filter(Boolean) : [];

          const payload: any = {
            name: row.name, slug,
            sku: row.sku || null,
            barcode: row.barcode || null,
            internal_code: (row as any).internal_code || null,
            price: row.price ?? 0,
            old_price: (row as any).old_price || null,
            cost_price: row.cost_price || null,
            wholesale_price: (row as any).wholesale_price || null,
            profit_margin: (row as any).profit_margin || null,
            stock: row.stock ?? 0,
            stock_available: row.stock ?? 0,
            min_stock: row.min_stock ?? 5,
            manufacturer: (row as any).manufacturer || null,
            stock_unit: (row as any).stock_unit || "un",
            short_description: (row as any).short_description || null,
            description: (row as any).description || null,
            warehouse_location: (row as any).warehouse_location || null,
            main_image: (row as any).main_image || null,
            keywords, tags: keywords,
            category_id, brand_id,
            is_active: row.is_active ?? true,
            is_featured: (row as any).is_featured ?? false,
            is_new: (row as any).is_new ?? false,
            is_flash: (row as any).is_flash ?? false,
            updated_at: new Date().toISOString(),
          };

          if (importMode === "create" || importMode === "both") {
            // Check if product exists by SKU
            const { data: existing } = await supabase
              .from("products").select("id").eq("sku", row.sku ?? "").maybeSingle();

            if (existing && (importMode === "update" || importMode === "both")) {
              await supabase.from("products").update(payload).eq("id", existing.id);
            } else if (!existing) {
              await supabase.from("products").insert(payload);
            }
          }

          done++;
          setProgress(p => ({ ...p, done }));
        } catch (err) {
          errors++;
          setProgress(p => ({ ...p, errors: p.errors + 1 }));
        }
      }

      return { done, errors };
    },
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      setStep("done");
      toast.success(`Importação concluída: ${result.done} produtos processados${result.errors > 0 ? `, ${result.errors} erros` : ""}`);
    },
    onError: (e: any) => { setStep("preview"); toast.error(e.message); },
  });

  const stats = {
    ok: rows.filter(r => r.status === "ok").length,
    warning: rows.filter(r => r.status === "warning").length,
    error: rows.filter(r => r.status === "error").length,
  };

  const reset = () => { setRows([]); setFileName(""); setStep("idle"); setProgress({ done: 0, total: 0, errors: 0 }); };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black" style={{ color: DARK }}>Importação de Produtos</h2>
          <p className="text-sm text-gray-500">Suporta Excel (.xlsx) e CSV (.csv)</p>
        </div>
        <button onClick={downloadTemplate}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold text-purple-700 border-purple-200 hover:bg-purple-50 transition-all">
          <FileSpreadsheet className="w-4 h-4" /> Descarregar Template
        </button>
      </div>

      {/* Step: Upload */}
      {step === "idle" && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-gray-200 rounded-2xl p-12 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-purple-400 hover:bg-purple-50/30 transition-all"
        >
          <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} />
          <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">
            <Upload className="w-8 h-8 text-purple-500" />
          </div>
          <div className="text-center">
            <p className="text-base font-black text-gray-700">Arraste o ficheiro aqui ou <span className="text-purple-600 underline">clique para seleccionar</span></p>
            <p className="text-sm text-gray-400 mt-1">Excel (.xlsx, .xls) ou CSV (.csv)</p>
          </div>
          <div className="text-xs text-gray-300 mt-2">Use o template para garantir o formato correcto</div>
        </div>
      )}

      {/* Step: Preview */}
      {step === "preview" && rows.length > 0 && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="bg-gray-100 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-600">
              📄 {fileName} · {rows.length} linhas
            </div>
            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ${stats.ok > 0 ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
              ✓ {stats.ok} válidas
            </div>
            {stats.warning > 0 && (
              <div className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-100 text-orange-700">
                ⚠ {stats.warning} avisos
              </div>
            )}
            {stats.error > 0 && (
              <div className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-100 text-red-700">
                ✕ {stats.error} erros (serão ignoradas)
              </div>
            )}
          </div>

          {/* Import mode */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-500 uppercase">Modo:</span>
            {[
              { v: "both", label: "Criar + Actualizar (por SKU)" },
              { v: "create", label: "Apenas Criar novos" },
              { v: "update", label: "Apenas Actualizar existentes" },
            ].map(({ v, label }) => (
              <button key={v} onClick={() => setImportMode(v as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${importMode === v ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400"}`}>
                {label}
              </button>
            ))}
          </div>

          {/* Table preview */}
          <div className="border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-xs">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold text-gray-500 w-8">Ln.</th>
                    <th className="text-left px-3 py-2 font-bold text-gray-500">Nome</th>
                    <th className="text-left px-3 py-2 font-bold text-gray-500">SKU</th>
                    <th className="text-left px-3 py-2 font-bold text-gray-500">Preço</th>
                    <th className="text-left px-3 py-2 font-bold text-gray-500">Stock</th>
                    <th className="text-left px-3 py-2 font-bold text-gray-500">Estado</th>
                    <th className="w-6 px-3 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <>
                      <tr key={i} className={`border-t hover:bg-gray-50 cursor-pointer ${r.status === "error" ? "bg-red-50/50" : r.status === "warning" ? "bg-orange-50/50" : ""}`}
                        onClick={() => setExpandedRow(expandedRow === i ? null : i)}>
                        <td className="px-3 py-2 text-gray-400 font-mono">{r.row}</td>
                        <td className="px-3 py-2 font-semibold">{r.name ?? <span className="text-red-400 italic">vazio</span>}</td>
                        <td className="px-3 py-2 font-mono text-gray-500">{r.sku ?? "—"}</td>
                        <td className="px-3 py-2 font-bold" style={{ color: P }}>{r.price ? formatKz(r.price) : "—"}</td>
                        <td className="px-3 py-2">{r.stock}</td>
                        <td className="px-3 py-2">
                          {r.status === "ok" && <span className="flex items-center gap-1 text-green-600 font-bold"><CheckCircle2 className="w-3 h-3" />OK</span>}
                          {r.status === "warning" && <span className="flex items-center gap-1 text-orange-500 font-bold"><AlertTriangle className="w-3 h-3" />{r.warnings.length} aviso(s)</span>}
                          {r.status === "error" && <span className="flex items-center gap-1 text-red-500 font-bold"><XCircle className="w-3 h-3" />{r.errors.length} erro(s)</span>}
                        </td>
                        <td className="px-3 py-2">{expandedRow === i ? <ChevronDown className="w-3 h-3 text-gray-400" /> : <ChevronRight className="w-3 h-3 text-gray-400" />}</td>
                      </tr>
                      {expandedRow === i && (r.errors.length > 0 || r.warnings.length > 0) && (
                        <tr key={`${i}-detail`} className="bg-white">
                          <td colSpan={7} className="px-4 py-2">
                            {r.errors.map((e, ei) => <div key={ei} className="flex items-center gap-1.5 text-xs text-red-600"><XCircle className="w-3 h-3" />{e}</div>)}
                            {r.warnings.map((w, wi) => <div key={wi} className="flex items-center gap-1.5 text-xs text-orange-500"><AlertTriangle className="w-3 h-3" />{w}</div>)}
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => doImport.mutate()}
              disabled={stats.ok + stats.warning === 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              <Upload className="w-4 h-4" />
              Importar {stats.ok + stats.warning} produto(s)
              {stats.error > 0 && <span className="text-xs opacity-70">(ignora {stats.error} erros)</span>}
            </button>
            <button onClick={reset} className="px-5 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      )}

      {/* Step: Importing */}
      {step === "importing" && (
        <div className="bg-white rounded-2xl border p-8 text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin mx-auto" style={{ color: P }} />
          <div>
            <p className="font-black text-lg" style={{ color: DARK }}>A importar produtos...</p>
            <p className="text-sm text-gray-500 mt-1">{progress.done} de {progress.total} processados</p>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div className="h-2 rounded-full transition-all" style={{ background: `linear-gradient(90deg, ${NAVY}, ${P})`, width: `${progress.total > 0 ? (progress.done / progress.total) * 100 : 0}%` }} />
          </div>
          {progress.errors > 0 && <p className="text-xs text-red-500">{progress.errors} erro(s) encontrados</p>}
        </div>
      )}

      {/* Step: Done */}
      {step === "done" && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
          <div>
            <p className="font-black text-lg text-green-700">Importação Concluída!</p>
            <p className="text-sm text-green-600 mt-1">
              {progress.done} produtos importados · {progress.errors} erros
            </p>
          </div>
          <button onClick={reset} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm mx-auto text-white"
            style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
            <RefreshCw className="w-4 h-4" /> Nova Importação
          </button>
        </div>
      )}
    </div>
  );
}

// ─── EXPORT COMPONENT ─────────────────────────────────────────
export function ProductExporter() {
  const [format, setFormat] = useState<"xlsx" | "csv">("xlsx");
  const [filter, setFilter] = useState<"all" | "active" | "lowstock" | "outofstock" | "inactive">("all");
  const [exporting, setExporting] = useState(false);

  const doExport = async () => {
    setExporting(true);
    try {
      let query = supabase
        .from("products")
        .select(`id, name, sku, internal_code, barcode, price, old_price, cost_price,
                 additional_costs, profit_margin, wholesale_price, min_price, tax_rate,
                 stock, stock_available, stock_reserved, stock_in_transit, min_stock, max_stock,
                 reorder_point, warehouse_location, manufacturer, stock_unit,
                 short_description, description, keywords, tags,
                 is_active, is_featured, is_flash, is_new, is_promotional,
                 main_image, video_url, created_at, last_sold_at,
                 categories(name), brands(name)`)
        .order("name");

      if (filter === "active") query = query.eq("is_active", true);
      else if (filter === "inactive") query = query.eq("is_active", false);
      else if (filter === "outofstock") query = (query as any).eq("stock", 0);
      else if (filter === "lowstock") query = (query as any).gt("stock", 0);

      const { data, error } = await query;
      if (error) throw error;

      const exportRows = (data ?? [])
        .filter(p => {
          if (filter === "lowstock") return p.stock > 0 && p.stock <= (p.min_stock ?? 5);
          return true;
        })
        .map((p: any) => ({
          "Nome": p.name,
          "SKU": p.sku,
          "Código Interno": p.internal_code,
          "Código de Barras": p.barcode,
          "Categoria": p.categories?.name ?? "",
          "Marca": p.brands?.name ?? "",
          "Fabricante": p.manufacturer,
          "Unidade": p.stock_unit,
          "Preço de Venda (Kz)": p.price,
          "Preço Custo (Kz)": p.cost_price,
          "Custos Adicionais (Kz)": p.additional_costs,
          "Margem (%)": p.profit_margin,
          "Preço Promocional (Kz)": p.old_price,
          "Preço Atacado (Kz)": p.wholesale_price,
          "Preço Mínimo (Kz)": p.min_price,
          "IVA (%)": p.tax_rate,
          "Stock Total": p.stock,
          "Stock Disponível": p.stock_available,
          "Stock Reservado": p.stock_reserved,
          "Stock Trânsito": p.stock_in_transit,
          "Stock Mínimo": p.min_stock,
          "Stock Máximo": p.max_stock,
          "Ponto Reposição": p.reorder_point,
          "Localização Armazém": p.warehouse_location,
          "Activo": p.is_active ? "SIM" : "NÃO",
          "Destaque": p.is_featured ? "SIM" : "NÃO",
          "Novo": p.is_new ? "SIM" : "NÃO",
          "Flash": p.is_flash ? "SIM" : "NÃO",
          "Promocional": p.is_promotional ? "SIM" : "NÃO",
          "Imagem Principal": p.main_image,
          "Vídeo": p.video_url,
          "Palavras-Chave": Array.isArray(p.keywords) ? p.keywords.join(", ") : "",
          "Descrição Curta": p.short_description,
          "Criado Em": p.created_at ? new Date(p.created_at).toLocaleDateString("pt-PT") : "",
          "Última Venda": p.last_sold_at ? new Date(p.last_sold_at).toLocaleDateString("pt-PT") : "Nunca",
        }));

      const filename = `produtos_3ADM_${filter}_${new Date().toISOString().split("T")[0]}`;

      if (format === "csv") {
        const csv = Papa.unparse(exportRows);
        const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = `${filename}.csv`; a.click();
        URL.revokeObjectURL(url);
      } else {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(exportRows);
        ws["!cols"] = Object.keys(exportRows[0] ?? {}).map(() => ({ wch: 20 }));
        XLSX.utils.book_append_sheet(wb, ws, "Produtos");
        XLSX.writeFile(wb, `${filename}.xlsx`);
      }

      toast.success(`Exportado com sucesso: ${exportRows.length} produto(s)`);
    } catch (err: any) {
      toast.error(`Erro na exportação: ${err.message}`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-black" style={{ color: DARK }}>Exportação de Produtos</h2>
        <p className="text-sm text-gray-500">Exporta o catálogo com todos os campos</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Formato</label>
          <div className="flex gap-2">
            {[
              { v: "xlsx", label: "Excel (.xlsx)", Icon: FileSpreadsheet },
              { v: "csv", label: "CSV (.csv)", Icon: FileText },
            ].map(({ v, label, Icon }) => (
              <button key={v} onClick={() => setFormat(v as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border-2 transition-all ${format === v ? "border-primary text-primary bg-purple-50" : "border-gray-200 text-gray-400 hover:border-gray-300"}`}>
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelCls}>Filtro de Produtos</label>
          <select value={filter} onChange={e => setFilter(e.target.value as any)} className={inputCls}>
            <option value="all">Todos os produtos</option>
            <option value="active">Apenas activos</option>
            <option value="inactive">Apenas inactivos</option>
            <option value="lowstock">Stock baixo</option>
            <option value="outofstock">Esgotados (stock = 0)</option>
          </select>
        </div>
      </div>

      {/* Export options info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
        <strong>Campos incluídos na exportação:</strong> Nome, SKU, Código Interno, Barcode, Categoria, Marca, Fabricante, Unidade, Preços (venda/custo/promoção/atacado/mínimo), IVA, Margem, Stock (total/disponível/reservado/trânsito/mínimo/máximo), Localização Armazém, Estados, Imagem, Vídeo, Palavras-chave, Datas.
      </div>

      <button onClick={doExport} disabled={exporting}
        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50 w-full sm:w-auto"
        style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
        {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        {exporting ? "A exportar..." : `Exportar para ${format.toUpperCase()}`}
      </button>
    </div>
  );
}

// ─── LOTS & SERIES MANAGER ─────────────────────────────────────
async function getLots(productId: string) {
  const { data, error } = await supabase
    .from("product_lots")
    .select("*, user_profiles(full_name)")
    .eq("product_id", productId)
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

const EMPTY_LOT = {
  lot_number: "", serial_number: "", quantity: "1", quantity_remaining: "1",
  manufactured_at: "", expires_at: "", supplier: "", purchase_price: "", notes: "",
};

function LotForm({ productId, initial, onClose, hasSerial }: any) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial ? {
    ...initial,
    quantity: String(initial.quantity),
    quantity_remaining: String(initial.quantity_remaining),
    purchase_price: initial.purchase_price ? String(initial.purchase_price) : "",
    manufactured_at: initial.manufactured_at ?? "",
    expires_at: initial.expires_at ?? "",
  } : EMPTY_LOT);
  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }));

  const isExpiringSoon = form.expires_at && new Date(form.expires_at) < new Date(Date.now() + 30 * 86400000);

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        product_id: productId,
        lot_number: form.lot_number || null,
        serial_number: form.serial_number || null,
        quantity: parseInt(form.quantity) || 1,
        quantity_remaining: parseInt(form.quantity_remaining) || parseInt(form.quantity) || 1,
        manufactured_at: form.manufactured_at || null,
        expires_at: form.expires_at || null,
        supplier: form.supplier || null,
        purchase_price: form.purchase_price ? parseFloat(form.purchase_price) : null,
        notes: form.notes || null,
      };
      if (initial?.id) {
        const { error } = await supabase.from("product_lots").update(payload).eq("id", initial.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("product_lots").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["product-lots", productId] });
      toast.success(initial ? "Lote actualizado!" : "Lote registado!");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-5 rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <h2 className="text-white font-black">{initial ? "Editar Lote" : "Registar Lote / Série"}</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Número do Lote</label>
              <input value={form.lot_number} onChange={f("lot_number")} className={inputCls} placeholder="LOT-2024-001" />
            </div>
            {hasSerial && (
              <div>
                <label className={labelCls}>Número de Série</label>
                <input value={form.serial_number} onChange={f("serial_number")} className={inputCls} placeholder="SN-XXXXXXXXX" />
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Quantidade Total</label>
              <input type="number" value={form.quantity} onChange={f("quantity")} className={inputCls} min="1" />
            </div>
            <div>
              <label className={labelCls}>Qtd. Restante</label>
              <input type="number" value={form.quantity_remaining} onChange={f("quantity_remaining")} className={inputCls} min="0" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Data de Fabrico</label>
              <input type="date" value={form.manufactured_at} onChange={f("manufactured_at")} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>
                Data de Validade
                {isExpiringSoon && form.expires_at && <span className="ml-1 text-orange-500">⚠ Próxima</span>}
              </label>
              <input type="date" value={form.expires_at} onChange={f("expires_at")}
                className={inputCls + (isExpiringSoon && form.expires_at ? " border-orange-400 bg-orange-50" : "")} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Fornecedor</label>
              <input value={form.supplier} onChange={f("supplier")} className={inputCls} placeholder="Nome do fornecedor" />
            </div>
            <div>
              <label className={labelCls}>Preço de Compra (Kz)</label>
              <input type="number" value={form.purchase_price} onChange={f("purchase_price")} className={inputCls} placeholder="0" />
            </div>
          </div>
          <div>
            <label className={labelCls}>Observações</label>
            <input value={form.notes} onChange={f("notes")} className={inputCls} placeholder="Notas adicionais..." />
          </div>
          <div className="flex gap-3 pt-2 border-t">
            <button onClick={() => save.mutate()} disabled={save.isPending}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              {save.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Guardar
            </button>
            <button onClick={onClose} className="px-5 py-3 rounded-xl border text-sm font-bold hover:bg-gray-50">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LotsManager({ productId, productName, hasSerial = false }: { productId: string; productName: string; hasSerial?: boolean }) {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const { data: lots = [], isLoading } = useQuery({
    queryKey: ["product-lots", productId],
    queryFn: () => getLots(productId),
    enabled: !!productId,
  });

  const deactivate = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_lots").update({ is_active: false }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["product-lots", productId] }); toast.success("Lote arquivado"); },
  });

  const today = new Date();
  const expiringSoon = lots.filter((l: any) => l.expires_at && new Date(l.expires_at) < new Date(today.getTime() + 30 * 86400000));
  const expired = lots.filter((l: any) => l.expires_at && new Date(l.expires_at) < today);

  return (
    <div className="space-y-4">
      {(showForm || editing) && (
        <LotForm productId={productId} initial={editing} hasSerial={hasSerial}
          onClose={() => { setShowForm(false); setEditing(null); }} />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-black text-sm" style={{ color: DARK }}>Lotes & Séries — {productName}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{lots.length} lote(s) activo(s)</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-black"
          style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <Plus className="w-3.5 h-3.5" /> Novo Lote
        </button>
      </div>

      {/* Alerts */}
      {expired.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2 text-xs text-red-700 font-bold">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {expired.length} lote(s) com validade expirada!
        </div>
      )}
      {expiringSoon.length > expired.length && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center gap-2 text-xs text-orange-700 font-bold">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {expiringSoon.length - expired.length} lote(s) a expirar nos próximos 30 dias
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-6"><Loader2 className="w-6 h-6 animate-spin" style={{ color: P }} /></div>
      ) : lots.length === 0 ? (
        <div className="text-center py-8 border rounded-xl text-gray-400 text-sm">
          <Hash className="w-8 h-8 mx-auto mb-2 opacity-20" />
          Sem lotes registados. Clique em "Novo Lote" para começar.
        </div>
      ) : (
        <div className="border rounded-xl overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-gray-50">
              <tr>
                {["Lote", hasSerial && "Série", "Qtd. Total", "Restante", "Fabrico", "Validade", "Fornecedor", "Preço Compra", ""].filter(Boolean).map(h => (
                  <th key={String(h)} className="text-left px-3 py-2 font-bold text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lots.map((l: any) => {
                const isExpired = l.expires_at && new Date(l.expires_at) < today;
                const isNearExpiry = !isExpired && l.expires_at && new Date(l.expires_at) < new Date(today.getTime() + 30 * 86400000);
                const remaining = l.quantity_remaining / l.quantity;
                return (
                  <tr key={l.id} className={`border-t hover:bg-gray-50 ${isExpired ? "bg-red-50/40" : isNearExpiry ? "bg-orange-50/40" : ""}`}>
                    <td className="px-3 py-2 font-mono font-bold text-gray-700">{l.lot_number ?? "—"}</td>
                    {hasSerial && <td className="px-3 py-2 font-mono text-gray-500">{l.serial_number ?? "—"}</td>}
                    <td className="px-3 py-2 font-bold">{l.quantity}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${remaining <= 0.2 ? "text-red-600" : remaining <= 0.5 ? "text-orange-500" : "text-green-600"}`}>
                          {l.quantity_remaining}
                        </span>
                        <div className="w-12 bg-gray-200 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-green-500 transition-all" style={{ width: `${Math.max(0, Math.min(100, remaining * 100))}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-gray-500">{l.manufactured_at ? new Date(l.manufactured_at).toLocaleDateString("pt-PT") : "—"}</td>
                    <td className="px-3 py-2">
                      {l.expires_at ? (
                        <span className={`font-bold flex items-center gap-1 ${isExpired ? "text-red-600" : isNearExpiry ? "text-orange-500" : "text-gray-600"}`}>
                          <Calendar className="w-3 h-3" />
                          {new Date(l.expires_at).toLocaleDateString("pt-PT")}
                          {isExpired && <span className="text-[10px] bg-red-100 px-1 rounded">Expirado</span>}
                          {isNearExpiry && !isExpired && <span className="text-[10px] bg-orange-100 px-1 rounded">Em breve</span>}
                        </span>
                      ) : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-3 py-2 text-gray-500">{l.supplier ?? "—"}</td>
                    <td className="px-3 py-2 font-bold" style={{ color: P }}>{l.purchase_price ? formatKz(l.purchase_price) : "—"}</td>
                    <td className="px-3 py-2">
                      <div className="flex gap-1.5">
                        <button onClick={() => setEditing(l)} className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => { if (confirm("Arquivar este lote?")) deactivate.mutate(l.id); }}
                          className="w-7 h-7 rounded-lg bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── IMPORT/EXPORT + LOTS — MAIN VIEW ──────────────────────────
export function ImportExportManager() {
  const [activeTab, setActiveTab] = useState<"import" | "export" | "lots">("import");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products-lots"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, name, sku, main_image, has_lots, has_serial, stock")
        .eq("is_active", true)
        .order("name");
      return data ?? [];
    },
    enabled: activeTab === "lots",
  });

  const TABS = [
    { id: "import", label: "Importação", Icon: Upload },
    { id: "export", label: "Exportação", Icon: Download },
    { id: "lots",   label: "Lotes & Séries", Icon: Layers },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black" style={{ color: DARK }}>Importação / Exportação & Lotes</h1>
        <p className="text-sm text-gray-500 mt-0.5">Gerir dados em massa e rastreabilidade de lotes</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setActiveTab(id as any)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition-all
              ${activeTab === id ? "border-purple-600 text-purple-700" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === "import" && <ProductImporter />}
        {activeTab === "export" && <ProductExporter />}
        {activeTab === "lots" && (
          <div className="space-y-5">
            {!selectedProduct ? (
              <div>
                <p className="text-sm text-gray-500 mb-4">Seleccione um produto para gerir os seus lotes e séries:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {products.map((p: any) => (
                    <button key={p.id} onClick={() => setSelectedProduct(p)}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border hover:border-purple-300 hover:shadow-sm transition-all text-left group">
                      {p.main_image
                        ? <img src={p.main_image} alt="" className="w-10 h-10 object-cover rounded-lg shrink-0" />
                        : <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0"><Package className="w-5 h-5 text-gray-300" /></div>}
                      <div className="min-w-0">
                        <div className="font-semibold text-sm line-clamp-1 group-hover:text-purple-700 transition-colors">{p.name}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-2">
                          <span>{p.sku}</span>
                          {p.has_lots && <span className="bg-purple-100 text-purple-600 px-1.5 rounded text-[10px] font-bold">Lotes</span>}
                          {p.has_serial && <span className="bg-blue-100 text-blue-600 px-1.5 rounded text-[10px] font-bold">Séries</span>}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-purple-500 ml-auto shrink-0" />
                    </button>
                  ))}
                </div>
                {products.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Package className="w-10 h-10 mx-auto mb-3 opacity-20" />
                    <p className="font-semibold">Nenhum produto activo encontrado.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <button onClick={() => setSelectedProduct(null)}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary transition-colors">
                  ← Voltar à lista de produtos
                </button>
                <LotsManager
                  productId={selectedProduct.id}
                  productName={selectedProduct.name}
                  hasSerial={selectedProduct.has_serial}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
