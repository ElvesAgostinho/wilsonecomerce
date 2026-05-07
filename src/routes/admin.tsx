import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Package, ShoppingBag, Users, TrendingUp, AlertTriangle, BarChart3, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getDashboardKPIs, getAllOrders, updateOrderStatus } from "@/services/admin";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatKz } from "@/lib/format";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({ component: Admin });

const ORDER_STATUSES = ["pendente", "confirmado", "em_preparacao", "enviado", "entregue", "cancelado"] as const;

function Admin() {
  const { profile, loading, isAdmin } = useAuth();
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("todos");
  const [activeTab, setActiveTab] = useState("dashboard");

  const { data: kpis, isLoading: kpisLoading } = useQuery({
    queryKey: ["admin", "kpis"],
    queryFn: getDashboardKPIs,
    enabled: isAdmin,
    refetchInterval: 30000, // refresh every 30s
  });

  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["admin", "orders", statusFilter],
    queryFn: () => getAllOrders({ status: statusFilter, limit: 50 }),
    enabled: isAdmin && activeTab === "orders",
  });

  const updateStatus = useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: string }) =>
      updateOrderStatus(orderId, status, undefined, profile?.id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
      qc.invalidateQueries({ queryKey: ["admin", "kpis"] });
      toast.success("Status actualizado");
    },
    onError: () => toast.error("Erro ao actualizar status"),
  });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <AlertTriangle className="w-12 h-12 text-destructive" />
        <h1 className="text-2xl font-bold">Acesso negado</h1>
        <p className="text-muted-foreground">Apenas administradores têm acesso a esta área.</p>
        <Link to="/" className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold">Voltar à loja</Link>
      </div>
    );
  }

  const KPI = ({ icon: Icon, label, value, sub, color }: any) => (
    <div className="bg-card border rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-2xl font-extrabold">{kpisLoading ? <div className="h-7 w-24 bg-secondary rounded animate-pulse" /> : value}</div>
      {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
    </div>
  );

  const statusColor: Record<string, string> = {
    pendente: "bg-warning/20 text-warning border-warning/30",
    confirmado: "bg-blue-500/20 text-blue-600 border-blue-300",
    em_preparacao: "bg-purple-500/20 text-purple-600 border-purple-300",
    enviado: "bg-primary/20 text-primary border-primary/30",
    entregue: "bg-success/20 text-success border-success/30",
    cancelado: "bg-destructive/20 text-destructive border-destructive/30",
    devolvido: "bg-muted/50 text-muted-foreground border-muted",
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Admin header */}
      <div className="bg-background border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">W</div>
            <div>
              <div className="font-bold text-sm">Wilson Admin</div>
              <div className="text-xs text-muted-foreground capitalize">{profile?.role}</div>
            </div>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Ver loja</Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-background border rounded-xl p-1 w-fit">
          {[["dashboard", "Dashboard", BarChart3], ["orders", "Pedidos", Package], ["products", "Produtos", ShoppingBag], ["customers", "Clientes", Users]].map(([t, l, Icon]: any) => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium ${activeTab === t ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}>
              <Icon className="w-4 h-4" /> {l}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KPI icon={TrendingUp} label="Receita total" value={kpis ? formatKz(kpis.total_revenue) : "—"} sub="todos os pedidos" color="bg-primary" />
              <KPI icon={TrendingUp} label="Receita este mês" value={kpis ? formatKz(kpis.revenue_month) : "—"} sub="mês actual" color="bg-blue-500" />
              <KPI icon={Package} label="Pedidos hoje" value={kpis?.orders_today ?? "—"} sub={`${kpis?.orders_pending ?? 0} pendentes`} color="bg-orange-500" />
              <KPI icon={Users} label="Clientes" value={kpis?.customers_count ?? "—"} sub={`${kpis?.products_count ?? 0} produtos activos`} color="bg-green-500" />
            </div>

            {(kpis?.low_stock ?? 0) > 0 && (
              <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
                <span className="text-sm font-medium">{kpis?.low_stock} produtos com stock baixo. <button onClick={() => setActiveTab("products")} className="underline text-primary">Ver produtos</button></span>
              </div>
            )}

            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Últimos pedidos</h2>
              <button onClick={() => setActiveTab("orders")} className="text-sm text-primary font-semibold">Ver todos os pedidos →</button>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === "orders" && (
          <div className="bg-card border rounded-xl overflow-hidden">
            <div className="p-4 border-b flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-bold">Gestão de pedidos</h2>
              <div className="flex gap-2 flex-wrap">
                {["todos", ...ORDER_STATUSES].map((s) => (
                  <button key={s} onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize ${statusFilter === s ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              {ordersLoading ? (
                <div className="p-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" /></div>
              ) : orders.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">Nenhum pedido encontrado.</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-secondary border-b">
                    <tr>
                      {["Pedido", "Cliente", "Total", "Pagamento", "Status", "Data", "Acção"].map((h) => (
                        <th key={h} className="text-left px-4 py-3 font-semibold text-xs text-muted-foreground">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o: any) => (
                      <tr key={o.id} className="border-b hover:bg-accent/50">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">{o.order_number}</td>
                        <td className="px-4 py-3">
                          <div>{o.user_profiles?.full_name ?? o.guest_email ?? "—"}</div>
                          <div className="text-xs text-muted-foreground">{o.user_profiles?.phone ?? o.guest_phone ?? ""}</div>
                        </td>
                        <td className="px-4 py-3 font-semibold">{formatKz(o.total)}</td>
                        <td className="px-4 py-3 capitalize">{o.payments?.[0]?.method ?? "—"}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold border capitalize ${statusColor[o.status] ?? ""}`}>{o.status}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString("pt-PT")}</td>
                        <td className="px-4 py-3">
                          <select
                            defaultValue={o.status}
                            onChange={(e) => updateStatus.mutate({ orderId: o.id, status: e.target.value })}
                            className="border rounded px-2 py-1 text-xs bg-background"
                          >
                            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="bg-card border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">Gestão de produtos</h2>
              <Link to="/produtos" className="bg-primary text-primary-foreground text-sm px-4 py-2 rounded-lg font-semibold">+ Novo produto</Link>
            </div>
            <div className="text-sm text-muted-foreground">Gerencie o catálogo de produtos directamente via Supabase Dashboard ou use a API de admin para operações em massa.</div>
            <a href="https://supabase.com/dashboard/project/gfbykutcliwazsjlqtlq/editor" target="_blank" rel="noreferrer"
              className="inline-block mt-4 text-sm text-primary font-semibold underline">Abrir Supabase Table Editor →</a>
          </div>
        )}

        {activeTab === "customers" && (
          <div className="bg-card border rounded-xl p-5">
            <h2 className="font-bold mb-4">Clientes registados</h2>
            <div className="text-sm text-muted-foreground">Total de clientes: <span className="font-semibold text-primary">{kpis?.customers_count ?? "—"}</span></div>
            <a href="https://supabase.com/dashboard/project/gfbykutcliwazsjlqtlq/auth/users" target="_blank" rel="noreferrer"
              className="inline-block mt-4 text-sm text-primary font-semibold underline">Ver utilizadores no Supabase →</a>
          </div>
        )}
      </div>
    </div>
  );
}
