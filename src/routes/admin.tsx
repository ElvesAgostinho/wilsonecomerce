import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getDashboardKPIs, getAllOrders, updateOrderStatus, getAllCustomers } from "@/services/admin";
import { adminGetQuotations } from "@/services/content";
import { supabase } from "@/lib/supabase";
import { ProductManager } from "@/components/admin/ProductManager";
import { BlogManager, HighlightsManager, CategoriesManager } from "@/components/admin/ContentManagers";
import { BrandsManager } from "@/components/admin/BrandsManager";
import { CouponsManager } from "@/components/admin/CouponsManager";
import { PaymentsManager } from "@/components/admin/PaymentsManager";
import { UsersManager } from "@/components/admin/UsersManager";
import { StockDashboard } from "@/components/admin/StockDashboard";
import { ImportExportManager } from "@/components/admin/ImportExportManager";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import {
  LayoutDashboard, Package, ShoppingBag, Users, FileText, Newspaper,
  Star, Banknote, LogOut, AlertTriangle, Loader2, Check,
  X, Eye, ChevronRight, TrendingUp, BarChart3, Tag, UserCog,
  Building2, Ticket, Mail, MessageCircle, Lock, Home, Warehouse, ArrowUpDown,
} from "lucide-react";

export const Route = createFileRoute("/admin")({ component: Admin });

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";

const MENU = [
  { id: "dashboard",    label: "Dashboard",           Icon: LayoutDashboard },
  { id: "orders",       label: "Pedidos",              Icon: Package },
  { id: "products",     label: "Produtos",             Icon: ShoppingBag },
  { id: "stock",        label: "Stock & Inventário",   Icon: Warehouse },
  { id: "importexport", label: "Importar / Exportar",  Icon: ArrowUpDown },
  { id: "categories",   label: "Categorias",           Icon: Tag },
  { id: "brands",       label: "Marcas",               Icon: Building2 },
  { id: "coupons",      label: "Cupões",               Icon: Ticket },
  { id: "payments",     label: "Pagamentos",           Icon: Banknote },
  { id: "blog",         label: "Blog",                 Icon: Newspaper },
  { id: "highlights",   label: "Acontecimentos",       Icon: Star },
  { id: "quotations",   label: "Cotações",             Icon: FileText },
  { id: "customers",    label: "Utilizadores",         Icon: UserCog },
];

const STATUS_COLORS: Record<string, string> = {
  pendente: "bg-yellow-100 text-yellow-700",
  confirmado: "bg-blue-100 text-blue-700",
  em_preparacao: "bg-purple-100 text-purple-700",
  enviado: "bg-indigo-100 text-indigo-700",
  entregue: "bg-green-100 text-green-700",
  cancelado: "bg-red-100 text-red-700",
  devolvido: "bg-gray-100 text-gray-600",
};

function KpiCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500 font-medium">{label}</span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-2xl font-black" style={{ color: DARK }}>{value ?? "—"}</div>
    </div>
  );
}

function Admin() {
  const { profile, loading, isAdmin, signOut, isLoggingOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard");
  const qc = useQueryClient();

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/"; // Force hard reload to clear all admin query caches
  };

  const { data: kpis, isError: kpiError } = useQuery({ queryKey: ["admin", "kpis"], queryFn: getDashboardKPIs, enabled: isAdmin });
  const { data: orders = [], isError: orderError } = useQuery({ queryKey: ["admin","orders"], queryFn: () => getAllOrders({ limit: 50 }), enabled: isAdmin && tab === "orders" });
  const { data: customers = [] } = useQuery({ queryKey: ["admin","customers"], queryFn: () => getAllCustomers(50), enabled: isAdmin && tab === "customers" });
  const { data: quotations = [], isError: quoteError } = useQuery({ queryKey: ["admin","quotations"], queryFn: adminGetQuotations, enabled: isAdmin && tab === "quotations" });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: any) => updateOrderStatus(id, status, undefined, profile?.id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin","orders"] }); toast.success("Status atualizado"); },
  });

  const isError = kpiError || orderError || quoteError;

  if (loading || isLoggingOut) return <div className="min-h-screen flex items-center justify-center bg-white"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;

  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-4"><Lock className="w-10 h-10 text-red-500" /></div>
      <h1 className="text-2xl font-bold mb-2">Acesso Restrito</h1>
      <p className="text-muted-foreground mb-6 max-w-sm">Esta área é exclusiva para administradores da 3ADM. Verifique as suas credenciais.</p>
      <Link to="/" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-dark transition-all shadow-lg">
        <Home className="w-4 h-4" /> Voltar à Loja
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen flex" style={{ background: "#F5F3FF" }}>
      {/* Sidebar */}
      <aside className="w-64 min-h-screen flex flex-col shadow-xl sticky top-0 h-screen overflow-y-auto" style={{ background: `linear-gradient(180deg, ${NAVY} 0%, #23086B 100%)` }}>
        <div className="px-6 py-6 border-b border-white/10">
          <div className="text-white font-black text-lg tracking-tight">3ADM</div>
          <div className="text-white/40 text-xs mt-0.5">Painel Administrativo</div>
        </div>
        <div className="px-3 py-4 flex-1">
          {MENU.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold mb-1 transition-all ${tab === id ? "text-white" : "text-white/50 hover:text-white/80 hover:bg-white/5"}`}
              style={tab === id ? { background: "rgba(245,196,0,0.15)", color: GOLD } : {}}>
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </div>
        <div className="px-3 py-4 border-t border-white/10">
          <div className="px-4 py-2 text-xs text-white/40 mb-2">{profile?.full_name}</div>
          <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut className="w-4 h-4" /> Sair
          </button>
          <Link to="/" className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 mt-1">
            <Eye className="w-4 h-4" /> Ver Loja
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Dashboard */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black" style={{ color: DARK }}>Dashboard</h1>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              <KpiCard icon={TrendingUp} label="Receita Total" value={kpis ? formatKz(kpis.total_revenue) : "—"} color="bg-purple-600" />
              <KpiCard icon={BarChart3} label="Receita Este Mês" value={kpis ? formatKz(kpis.revenue_month) : "—"} color="bg-blue-600" />
              <KpiCard icon={Package} label="Pedidos Hoje" value={kpis?.orders_today} color="bg-orange-500" />
              <KpiCard icon={Users} label="Clientes" value={kpis?.customers_count} color="bg-green-600" />
            </div>
            {(kpis?.low_stock ?? 0) > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0" />
                <span className="text-sm font-medium text-yellow-800">{kpis?.low_stock} produtos com stock baixo.</span>
              </div>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MENU.slice(1).map(({ id, label, Icon }) => (
                <button key={id} onClick={() => setTab(id)}
                  className="bg-white rounded-2xl p-5 text-left shadow-sm border hover:shadow-md transition-all group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "#F5F0FF" }}>
                    <Icon className="w-5 h-5" style={{ color: P }} />
                  </div>
                  <div className="font-bold text-sm" style={{ color: DARK }}>{label}</div>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-1 group-hover:text-primary transition-colors">
                    Gerir <ChevronRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === "orders" && (
          <div>
            <h1 className="text-2xl font-black mb-6" style={{ color: DARK }}>Gestão de Pedidos</h1>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead style={{ background: "#F5F3FF" }}>
                    <tr>{["Nº Pedido","Cliente","Total","Pagamento","Status","Data","Acção"].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {orders.map((o: any) => (
                      <tr key={o.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono font-bold text-xs" style={{ color: P }}>{o.order_number}</td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-xs">{o.user_profiles?.full_name ?? o.guest_email ?? "—"}</div>
                          <div className="text-gray-400 text-xs">{o.user_profiles?.phone ?? o.guest_phone ?? ""}</div>
                        </td>
                        <td className="px-4 py-3 font-bold text-xs">{formatKz(o.total)}</td>
                        <td className="px-4 py-3 text-xs capitalize">
                          <div className="flex flex-col gap-1 items-start">
                            <span>{o.payments?.[0]?.method ?? "—"}</span>
                            {o.payment_proofs?.[0] && (
                              <a href={o.payment_proofs[0].file_url} target="_blank" rel="noreferrer"
                                className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded flex items-center gap-1 hover:bg-blue-100 transition-colors">
                                <Eye className="w-3 h-3" /> Ver Comprovativo
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${STATUS_COLORS[o.status] ?? ""}`}>{o.status}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-400">{new Date(o.created_at).toLocaleDateString("pt-PT")}</td>
                        <td className="px-4 py-3">
                          <select defaultValue={o.status} onChange={e => updateStatus.mutate({ id: o.id, status: e.target.value })}
                            className="border rounded-lg px-2 py-1 text-xs bg-white">
                            {["pendente","confirmado","em_preparacao","enviado","entregue","cancelado"].map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.length === 0 && <div className="p-12 text-center text-gray-400">Nenhum pedido encontrado.</div>}
              </div>
            </div>
          </div>
        )}

        {/* Products */}
        {tab === "products" && <ProductManager />}

        {/* Categories */}
        {tab === "categories" && <CategoriesManager />}

        {/* Blog */}
        {tab === "blog" && <BlogManager />}

        {/* Highlights */}
        {tab === "highlights" && <HighlightsManager />}


        {/* Quotations */}
        {tab === "quotations" && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h1 className="text-2xl font-black" style={{ color: DARK }}>Pedidos de Cotação</h1>
                {quotations.filter((q: any) => q.status === "novo").length > 0 && (
                  <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-700">
                    ⚡ {quotations.filter((q: any) => q.status === "novo").length} nova{quotations.filter((q: any) => q.status === "novo").length > 1 ? "s" : ""}
                  </span>
                )}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {quotations.length === 0 ? (
                <div className="p-16 text-center">
                  <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: "#F0EDF8" }}>
                    <FileText className="w-8 h-8" style={{ color: P }} />
                  </div>
                  <h3 className="font-black text-base mb-1" style={{ color: DARK }}>Nenhuma cotação recebida</h3>
                  <p className="text-sm text-gray-400">As cotações submetidas pelo formulário de Contacto aparecerão aqui.</p>
                </div>
              ) : (
                <div className="divide-y">
                  {quotations.map((q: any) => (
                    <div key={q.id} className={`p-5 transition-colors ${q.status === "novo" ? "bg-blue-50/30" : ""}`}>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="font-black text-sm" style={{ color: DARK }}>{q.subject}</div>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0
                              ${q.status === "novo" ? "bg-blue-100 text-blue-700" : q.status === "respondido" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                              {q.status === "novo" ? "🔵 Novo" : q.status === "respondido" ? "✅ Respondido" : q.status}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1 flex flex-wrap gap-x-2">
                            <span className="font-semibold">{q.full_name}</span>
                            {q.company && <span>· {q.company}</span>}
                            {q.email && <span>· {q.email}</span>}
                            <span>· {q.phone}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2 leading-relaxed">{q.description}</p>
                          <div className="text-[10px] text-gray-400 mt-1">
                            {new Date(q.created_at).toLocaleString("pt-PT")}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {/* WhatsApp */}
                        <a href={`https://wa.me/${(q.phone ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(`Olá ${q.full_name}! Recebemos o seu pedido de cotação para "${q.subject}". Podemos conversar agora?`)}`}
                          target="_blank" rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black text-white"
                          style={{ background: "#25D366" }}>
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                        {/* Email */}
                        {q.email && (
                          <a href={`mailto:${q.email}?subject=Re: ${encodeURIComponent(q.subject)}&body=${encodeURIComponent(`Olá ${q.full_name},\n\nObrigado pelo seu pedido. `)}`}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border hover:bg-gray-50">
                            <Mail className="w-3.5 h-3.5" /> Email
                          </a>
                        )}
                        {/* Marcar como respondido */}
                        {q.status !== "respondido" && (
                          <button
                            onClick={async () => {
                              const { error } = await supabase.from("quotations").update({ status: "respondido" }).eq("id", q.id);
                              if (!error) { qc.invalidateQueries({ queryKey: ["admin","quotations"] }); toast.success("Marcado como respondido"); }
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-50 text-green-700 border border-green-200 hover:bg-green-100">
                            <Check className="w-3.5 h-3.5" /> Marcar respondido
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}


        {/* Utilizadores */}
        {tab === "customers" && <UsersManager />}

        {/* Marcas */}
        {tab === "brands" && <BrandsManager />}

        {/* Cupões */}
        {tab === "coupons" && <CouponsManager />}

        {/* Stock & Inventário */}
        {tab === "stock" && <StockDashboard />}

        {/* Importar / Exportar */}
        {tab === "importexport" && <ImportExportManager />}

        {/* Pagamentos — componente completo com preview + WhatsApp */}
        {tab === "payments" && <PaymentsManager />}
      </main>
    </div>
  );
}
