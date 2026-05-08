import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getDashboardKPIs, getAllOrders, updateOrderStatus, adminCreateProduct, adminUpdateProduct, getAllCustomers } from "@/services/admin";
import { adminGetBlogPosts, adminUpsertBlogPost, adminDeleteBlogPost, adminGetHighlights, adminUpsertHighlight, adminDeleteHighlight, adminGetAllPaymentProofs, adminReviewPaymentProof, adminGetQuotations } from "@/services/content";
import { formatKz } from "@/lib/format";
import { toast } from "sonner";
import {
  LayoutDashboard, Package, ShoppingBag, Users, FileText, Newspaper,
  Star, Banknote, Settings, LogOut, AlertTriangle, Loader2, Check,
  X, Edit2, Trash2, Plus, Eye, ChevronRight, TrendingUp, BarChart3
} from "lucide-react";

export const Route = createFileRoute("/admin")({ component: Admin });

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";

const MENU = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "orders", label: "Pedidos", Icon: Package },
  { id: "products", label: "Produtos", Icon: ShoppingBag },
  { id: "payments", label: "Pagamentos", Icon: Banknote },
  { id: "blog", label: "Blog", Icon: Newspaper },
  { id: "highlights", label: "Acontecimentos", Icon: Star },
  { id: "quotations", label: "Cotações", Icon: FileText },
  { id: "customers", label: "Clientes", Icon: Users },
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
  const { profile, loading, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard");
  const qc = useQueryClient();

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  const { data: kpis } = useQuery({ queryKey: ["admin", "kpis"], queryFn: getDashboardKPIs, enabled: isAdmin });
  const { data: orders = [] } = useQuery({ queryKey: ["admin","orders"], queryFn: () => getAllOrders({ limit: 50 }), enabled: isAdmin && tab === "orders" });
  const { data: customers = [] } = useQuery({ queryKey: ["admin","customers"], queryFn: () => getAllCustomers(50), enabled: isAdmin && tab === "customers" });
  const { data: blogPosts = [] } = useQuery({ queryKey: ["admin","blog"], queryFn: adminGetBlogPosts, enabled: isAdmin && tab === "blog" });
  const { data: highlights = [] } = useQuery({ queryKey: ["admin","highlights"], queryFn: adminGetHighlights, enabled: isAdmin && tab === "highlights" });
  const { data: proofs = [] } = useQuery({ queryKey: ["admin","proofs"], queryFn: adminGetAllPaymentProofs, enabled: isAdmin && tab === "payments" });
  const { data: quotations = [] } = useQuery({ queryKey: ["admin","quotations"], queryFn: adminGetQuotations, enabled: isAdmin && tab === "quotations" });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: any) => updateOrderStatus(id, status, undefined, profile?.id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin","orders"] }); toast.success("Status actualizado"); },
  });

  const toggleBlog = useMutation({
    mutationFn: (post: any) => adminUpsertBlogPost({ id: post.id, is_published: !post.is_published }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin","blog"] }),
  });

  const delBlog = useMutation({
    mutationFn: (id: string) => adminDeleteBlogPost(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin","blog"] }); toast.success("Artigo eliminado"); },
  });

  const toggleHighlight = useMutation({
    mutationFn: (h: any) => adminUpsertHighlight({ id: h.id, is_published: !h.is_published }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin","highlights"] }),
  });

  const reviewProof = useMutation({
    mutationFn: ({ id, status }: any) => adminReviewPaymentProof(id, status, "", profile!.id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin","proofs"] }); toast.success("Comprovativo revisto"); },
  });

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div>;

  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <AlertTriangle className="w-12 h-12 text-red-500" />
      <h1 className="text-2xl font-black">Acesso Negado</h1>
      <Link to="/" className="px-5 py-2.5 rounded-xl text-white font-bold text-sm" style={{ background: P }}>Voltar à Loja</Link>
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
                        <td className="px-4 py-3 text-xs capitalize">{o.payments?.[0]?.method ?? "—"}</td>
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
        {tab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Produtos</h1>
              <a href="https://supabase.com/dashboard/project/gfbykutcliwazsjlqtlq/editor" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold" style={{ background: `linear-gradient(135deg,${NAVY},${P})` }}>
                <Plus className="w-4 h-4" /> Gerir no Supabase
              </a>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border text-center text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p className="font-semibold">Gestão de produtos via Supabase Dashboard</p>
              <p className="text-sm mt-1">Clique no botão acima para adicionar, editar ou remover produtos.</p>
            </div>
          </div>
        )}

        {/* Payments / Proofs */}
        {tab === "payments" && (
          <div>
            <h1 className="text-2xl font-black mb-6" style={{ color: DARK }}>Comprovativos de Pagamento</h1>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {proofs.length === 0
                ? <div className="p-12 text-center text-gray-400">Nenhum comprovativo enviado.</div>
                : <div className="divide-y">
                    {proofs.map((p: any) => (
                      <div key={p.id} className="p-4 flex items-center gap-4">
                        <div className="flex-1">
                          <div className="font-bold text-sm" style={{ color: DARK }}>{p.orders?.order_number ?? "—"}</div>
                          <div className="text-xs text-gray-500">{p.user_profiles?.full_name ?? "Convidado"} · {formatKz(p.orders?.total)}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{new Date(p.created_at).toLocaleString("pt-PT")}</div>
                        </div>
                        <a href={p.file_url} target="_blank" rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg text-xs font-bold border hover:bg-gray-50">
                          Ver Ficheiro
                        </a>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.status === "approved" ? "bg-green-100 text-green-700" : p.status === "rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                          {p.status === "approved" ? "Aprovado" : p.status === "rejected" ? "Rejeitado" : "Pendente"}
                        </span>
                        {p.status === "pending" && (
                          <div className="flex gap-2">
                            <button onClick={() => reviewProof.mutate({ id: p.id, status: "approved" })}
                              className="w-8 h-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center hover:bg-green-200">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={() => reviewProof.mutate({ id: p.id, status: "rejected" })}
                              className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center hover:bg-red-200">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
              }
            </div>
          </div>
        )}

        {/* Blog */}
        {tab === "blog" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão do Blog</h1>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {blogPosts.length === 0
                ? <div className="p-12 text-center text-gray-400">Nenhum artigo encontrado.</div>
                : <div className="divide-y">
                    {blogPosts.map((p: any) => (
                      <div key={p.id} className="p-4 flex items-center gap-4">
                        {p.image_url && <img src={p.image_url} alt="" className="w-16 h-16 object-cover rounded-lg shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm line-clamp-1" style={{ color: DARK }}>{p.title}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{p.category} · {new Date(p.created_at).toLocaleDateString("pt-PT")}</div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {p.is_published ? "Publicado" : "Rascunho"}
                        </span>
                        <button onClick={() => toggleBlog.mutate(p)}
                          className="px-3 py-1.5 rounded-lg border text-xs font-bold hover:bg-gray-50">
                          {p.is_published ? "Despublicar" : "Publicar"}
                        </button>
                        <button onClick={() => { if (confirm("Eliminar artigo?")) delBlog.mutate(p.id); }}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
              }
            </div>
          </div>
        )}

        {/* Highlights */}
        {tab === "highlights" && (
          <div>
            <h1 className="text-2xl font-black mb-6" style={{ color: DARK }}>Acontecimentos & Destaques</h1>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {highlights.length === 0
                ? <div className="p-12 text-center text-gray-400">Nenhum acontecimento.</div>
                : <div className="divide-y">
                    {highlights.map((h: any) => (
                      <div key={h.id} className="p-4 flex items-center gap-4">
                        {h.image_url && <img src={h.image_url} alt="" className="w-16 h-16 object-cover rounded-lg shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm line-clamp-1" style={{ color: DARK }}>{h.title}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{h.category}</div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${h.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {h.is_published ? "Publicado" : "Oculto"}
                        </span>
                        <button onClick={() => toggleHighlight.mutate(h)}
                          className="px-3 py-1.5 rounded-lg border text-xs font-bold hover:bg-gray-50">
                          {h.is_published ? "Ocultar" : "Publicar"}
                        </button>
                      </div>
                    ))}
                  </div>
              }
            </div>
          </div>
        )}

        {/* Quotations */}
        {tab === "quotations" && (
          <div>
            <h1 className="text-2xl font-black mb-6" style={{ color: DARK }}>Pedidos de Cotação</h1>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {quotations.length === 0
                ? <div className="p-12 text-center text-gray-400">Nenhuma cotação recebida.</div>
                : <div className="divide-y">
                    {quotations.map((q: any) => (
                      <div key={q.id} className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="font-bold text-sm" style={{ color: DARK }}>{q.subject}</div>
                            <div className="text-xs text-gray-500 mt-1">{q.full_name} · {q.email} · {q.phone}</div>
                            {q.company && <div className="text-xs text-gray-400">{q.company}</div>}
                            {q.service_type && <div className="text-xs mt-1 font-semibold" style={{ color: P }}>{q.service_type}</div>}
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold shrink-0 ${q.status === "novo" ? "bg-blue-100 text-blue-700" : q.status === "respondido" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                            {q.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-3 line-clamp-2">{q.description}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <a href={`mailto:${q.email}?subject=Re: ${encodeURIComponent(q.subject)}`}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold border hover:bg-gray-50">
                            Responder por Email
                          </a>
                          <a href={`https://wa.me/${q.phone.replace(/\D/g,"")}?text=${encodeURIComponent("Olá " + q.full_name + ", recebemos a sua cotação para: " + q.subject)}`}
                            target="_blank" rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-green-500 text-white hover:bg-green-600">
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
              }
            </div>
          </div>
        )}

        {/* Customers */}
        {tab === "customers" && (
          <div>
            <h1 className="text-2xl font-black mb-6" style={{ color: DARK }}>Clientes Registados</h1>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead style={{ background: "#F5F3FF" }}>
                    <tr>{["Nome","Telefone","Tipo","Província","Registado em"].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {customers.map((c: any) => (
                      <tr key={c.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3 font-semibold text-xs">{c.full_name || "—"}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{c.phone || "—"}</td>
                        <td className="px-4 py-3"><span className="px-2 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700 capitalize">{c.role}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-500">{c.province || "—"}</td>
                        <td className="px-4 py-3 text-xs text-gray-400">{new Date(c.created_at).toLocaleDateString("pt-PT")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {customers.length === 0 && <div className="p-12 text-center text-gray-400">Nenhum cliente.</div>}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
