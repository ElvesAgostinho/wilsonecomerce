/**
 * 3ADM Admin — Users Manager
 * Gestão completa de utilizadores: ver email, alterar papel, activar/desactivar
 * Apenas super_admin tem acesso total
 */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import {
  Users, Search, Shield, ShieldCheck, ShieldAlert,
  User, Building2, Loader2, RefreshCw, Mail, Phone,
  MapPin, ToggleLeft, ToggleRight, ChevronDown,
} from "lucide-react";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E", GOLD = "#F5C400";

const ROLES = [
  { value: "cliente",     label: "Cliente",     color: "bg-gray-100 text-gray-600",      Icon: User },
  { value: "b2b",         label: "B2B",          color: "bg-blue-100 text-blue-700",      Icon: Building2 },
  { value: "admin",       label: "Admin",        color: "bg-purple-100 text-purple-700",  Icon: Shield },
  { value: "super_admin", label: "Super Admin",  color: "bg-amber-100 text-amber-700",    Icon: ShieldCheck },
] as const;

type Role = typeof ROLES[number]["value"];

async function getAdminUsers() {
  const { data, error } = await supabase
    .from("admin_users_view" as any)
    .select("*");
  if (error) throw error;
  return (data ?? []) as any[];
}

async function changeUserRole(userId: string, role: Role) {
  const { error } = await supabase
    .from("user_profiles")
    .update({ role })
    .eq("id", userId);
  if (error) throw error;
}

async function toggleUserActive(userId: string, current: boolean) {
  const { error } = await supabase
    .from("user_profiles")
    .update({ is_active: !current })
    .eq("id", userId);
  if (error) throw error;
}

function RoleBadge({ role }: { role: string }) {
  const r = ROLES.find(x => x.value === role) ?? ROLES[0];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${r.color}`}>
      <r.Icon className="w-3 h-3" />
      {r.label}
    </span>
  );
}

function RoleDropdown({ userId, currentRole, disabled }: { userId: string; currentRole: string; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();

  const change = useMutation({
    mutationFn: (role: Role) => changeUserRole(userId, role),
    onSuccess: (_, role) => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success(`Papel alterado para "${ROLES.find(r => r.value === role)?.label}"`);
      setOpen(false);
    },
    onError: (e: any) => toast.error(e.message),
  });

  if (disabled) return <RoleBadge role={currentRole} />;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 group"
      >
        <RoleBadge role={currentRole} />
        <ChevronDown className="w-3 h-3 text-gray-400 group-hover:text-purple-600 transition-colors" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-1 z-20 bg-white border rounded-xl shadow-xl overflow-hidden min-w-[160px]"
            style={{ borderColor: "#EDE9F8" }}>
            {ROLES.map(r => (
              <button
                key={r.value}
                disabled={change.isPending}
                onClick={() => change.mutate(r.value)}
                className={`w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-left hover:bg-purple-50 transition-colors
                  ${currentRole === r.value ? "bg-purple-50 text-purple-700" : "text-gray-700"}`}
              >
                {change.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <r.Icon className="w-3 h-3" />}
                {r.label}
                {currentRole === r.value && " ✓"}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function UsersManager() {
  const { profile } = useAuth();
  const isSuperAdmin = profile?.role === "super_admin";
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");

  const { data: users = [], isLoading, error } = useQuery({
    queryKey: ["admin-users"],
    queryFn: getAdminUsers,
  });

  const toggleActive = useMutation({
    mutationFn: ({ id, active }: any) => toggleUserActive(id, active),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success("Estado actualizado");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const filtered = users.filter(u => {
    const matchSearch = !search ||
      (u.full_name ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (u.phone ?? "").includes(search);
    const matchRole = filterRole === "all" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  const roleCounts = ROLES.reduce((acc, r) => {
    acc[r.value] = users.filter(u => u.role === r.value).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black" style={{ color: DARK }}>Gestão de Utilizadores</h1>
          <p className="text-sm text-gray-500 mt-0.5">{users.length} utilizadores registados</p>
        </div>
        <button
          onClick={() => qc.invalidateQueries({ queryKey: ["admin-users"] })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold hover:bg-gray-50 transition-all"
        >
          <RefreshCw className="w-4 h-4" /> Actualizar
        </button>
      </div>

      {/* Role summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {ROLES.map(r => (
          <button
            key={r.value}
            onClick={() => setFilterRole(filterRole === r.value ? "all" : r.value)}
            className={`bg-white rounded-xl p-4 border-2 text-left transition-all hover:shadow-md
              ${filterRole === r.value ? "border-purple-500 shadow-md" : "border-transparent shadow-sm"}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${r.color}`}>
              <r.Icon className="w-4 h-4" />
            </div>
            <div className="text-xl font-black" style={{ color: DARK }}>{roleCounts[r.value] ?? 0}</div>
            <div className="text-xs font-bold text-gray-500">{r.label}</div>
          </button>
        ))}
      </div>

      {/* Search + filter */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 border rounded-xl px-4 py-2.5 flex-1 min-w-[200px] max-w-sm bg-white">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar por nome, email ou telefone..."
            className="flex-1 text-sm outline-none"
          />
        </div>
        {filterRole !== "all" && (
          <button onClick={() => setFilterRole("all")}
            className="px-4 py-2.5 rounded-xl border text-xs font-bold text-gray-500 hover:bg-gray-50 bg-white">
            ✕ Limpar filtro
          </button>
        )}
      </div>

      {/* Permission note */}
      {!isSuperAdmin && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2 text-xs text-amber-700 font-semibold">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          Apenas <strong>Super Admin</strong> pode alterar papéis de utilizadores.
        </div>
      )}

      {/* Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-sm text-red-600">
          Erro ao carregar utilizadores. Verifique as permissões da view.
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: "#F5F3FF" }}>
                <tr>
                  {["Utilizador", "Email", "Contacto", "Papel", "Localização", "Estado", "Registado"].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u: any) => {
                  const isMe = u.id === profile?.id;
                  return (
                    <tr key={u.id} className={`border-t transition-colors ${isMe ? "bg-purple-50/50" : "hover:bg-gray-50"}`}>
                      {/* Nome */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm shrink-0 text-white"
                            style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                            {(u.full_name?.[0] ?? u.email?.[0] ?? "?").toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-xs" style={{ color: DARK }}>
                              {u.full_name || "Sem nome"}
                              {isMe && <span className="ml-1 text-[10px] text-purple-500 font-black">(você)</span>}
                            </div>
                            {u.b2b_company && (
                              <div className="text-[10px] text-gray-400 flex items-center gap-1">
                                <Building2 className="w-2.5 h-2.5" /> {u.b2b_company}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-4 py-3">
                        <a href={`mailto:${u.email}`}
                          className="flex items-center gap-1 text-xs text-gray-500 hover:text-purple-600 transition-colors">
                          <Mail className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[180px]">{u.email || "—"}</span>
                        </a>
                      </td>

                      {/* Contacto */}
                      <td className="px-4 py-3">
                        {u.phone ? (
                          <a href={`tel:${u.phone}`}
                            className="flex items-center gap-1 text-xs text-gray-500 hover:text-purple-600 transition-colors">
                            <Phone className="w-3 h-3 shrink-0" /> {u.phone}
                          </a>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>

                      {/* Papel — dropdown para super_admin, badge para os restantes */}
                      <td className="px-4 py-3">
                        <RoleDropdown
                          userId={u.id}
                          currentRole={u.role}
                          disabled={!isSuperAdmin || isMe}
                        />
                        {isMe && (
                          <div className="text-[10px] text-gray-400 mt-0.5">Não pode alterar o seu próprio papel</div>
                        )}
                      </td>

                      {/* Localização */}
                      <td className="px-4 py-3">
                        {u.province ? (
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <MapPin className="w-3 h-3" /> {u.province}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>

                      {/* Estado activo */}
                      <td className="px-4 py-3">
                        <button
                          disabled={!isSuperAdmin || isMe}
                          onClick={() => isSuperAdmin && !isMe && toggleActive.mutate({ id: u.id, active: u.is_active })}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all
                            ${u.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}
                            ${isSuperAdmin && !isMe ? "hover:opacity-80 cursor-pointer" : "cursor-default opacity-70"}`}
                        >
                          {u.is_active
                            ? <><ToggleRight className="w-3 h-3" /> Activo</>
                            : <><ToggleLeft className="w-3 h-3" /> Inactivo</>
                          }
                        </button>
                      </td>

                      {/* Data */}
                      <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                        {new Date(u.created_at).toLocaleDateString("pt-PT")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-12 text-center text-gray-400">
                <Users className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p className="font-semibold">Nenhum utilizador encontrado.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* How to guide */}
      {isSuperAdmin && (
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 rounded-2xl p-5">
          <h3 className="font-black text-sm mb-3" style={{ color: NAVY }}>
            🔑 Como dar acesso de administrador ao seu cliente:
          </h3>
          <ol className="space-y-1.5 text-xs text-gray-600 list-decimal list-inside">
            <li>O cliente deve <strong>criar uma conta</strong> no site (botão "Entrar")</li>
            <li>Após registo, o cliente aparece aqui com o papel <strong>"Cliente"</strong></li>
            <li>Clique no badge do papel → seleccione <strong>"Super Admin"</strong> ou <strong>"Admin"</strong></li>
            <li>O cliente já pode aceder ao painel em <strong>/admin</strong> com as suas credenciais</li>
          </ol>
          <div className="mt-3 p-3 bg-white rounded-xl border border-amber-200 text-xs text-amber-700 font-semibold">
            ⚠️ <strong>Super Admin</strong> tem acesso total incluindo gestão de utilizadores. <strong>Admin</strong> gere produtos, pedidos e conteúdo mas não gere utilizadores.
          </div>
        </div>
      )}
    </div>
  );
}
