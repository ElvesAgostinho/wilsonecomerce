/**
 * 3ADM Admin — Payment Proofs Manager (completo)
 * Preview de imagem/PDF, Aprovar/Rejeitar, Notificar por WhatsApp
 */
import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminGetAllPaymentProofs, adminReviewPaymentProof } from "@/services/content";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { formatKz } from "@/lib/format";
import { whatsappLink } from "@/lib/format";
import {
  Loader2, CheckCircle2, XCircle, Clock, Eye, MessageCircle,
  FileText, RefreshCw,
} from "lucide-react";

const P = "#6B21A8", DARK = "#0F0B1E", NAVY = "#1A1F6E";

const STATUS_BADGE: Record<string, string> = {
  pending:  "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-600",
};
const STATUS_LABEL: Record<string, string> = {
  pending: "Pendente", approved: "Aprovado", rejected: "Rejeitado",
};

function ProofModal({ proof, adminId, onClose }: { proof: any; adminId: string; onClose: () => void }) {
  const qc = useQueryClient();
  const [note, setNote] = useState(proof.admin_note ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);

  const isImage = proof.file_type?.startsWith("image/") || /\.(jpg|jpeg|png|webp|gif)$/i.test(proof.file_url ?? "");

  const review = useMutation({
    mutationFn: ({ status }: { status: "approved" | "rejected" }) =>
      adminReviewPaymentProof(proof.id, status, note, adminId),
    onSuccess: (_, { status }) => {
      qc.invalidateQueries({ queryKey: ["admin-payment-proofs"] });
      toast.success(status === "approved" ? "✅ Pagamento aprovado!" : "❌ Pagamento rejeitado.");
      onClose();
    },
    onError: (e: any) => toast.error(e.message),
  });

  const orderNum = proof.orders?.order_number ?? "—";
  const clientName = proof.user_profiles?.full_name ?? "Cliente";
  const clientPhone = proof.user_profiles?.phone ?? "";
  const orderTotal = proof.orders?.total ?? 0;

  const waApproved = whatsappLink(
    `Olá ${clientName}! ✅ O seu comprovativo de pagamento para o pedido *${orderNum}* (${formatKz(orderTotal)}) foi *aprovado*. O seu pedido está a ser preparado. Obrigado por escolher a 3ADM! 🙏`
  );
  const waRejected = whatsappLink(
    `Olá ${clientName}! ❌ O comprovativo de pagamento para o pedido *${orderNum}* não foi aceite. Motivo: ${note || "Comprovativo inválido"}. Por favor envie novamente ou contacte-nos. 3ADM`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
          <div>
            <h2 className="text-white font-black">Comprovativo de Pagamento</h2>
            <p className="text-white/70 text-xs mt-0.5">Pedido: {orderNum} · {clientName}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-black ${STATUS_BADGE[proof.status]}`}>{STATUS_LABEL[proof.status]}</span>
        </div>

        <div className="p-5 space-y-5">
          {/* Info do pedido */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Pedido", value: orderNum },
              { label: "Total", value: formatKz(orderTotal) },
              { label: "Data", value: new Date(proof.created_at).toLocaleDateString("pt-PT") },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3">
                <div className="text-xs text-gray-500 font-medium mb-0.5">{label}</div>
                <div className="font-black text-sm" style={{ color: DARK }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Preview do ficheiro */}
          <div>
            <div className="text-xs font-bold mb-2 uppercase tracking-wide text-gray-500">Comprovativo enviado</div>
            {isImage ? (
              <div className="relative">
                <img
                  src={proof.file_url}
                  alt="Comprovativo"
                  className="w-full max-h-72 object-contain rounded-xl border bg-gray-50 cursor-zoom-in"
                  onClick={() => setPreviewOpen(true)}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                {previewOpen && (
                  <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80" onClick={() => setPreviewOpen(false)}>
                    <img src={proof.file_url} alt="Comprovativo" className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl" />
                  </div>
                )}
                <a href={proof.file_url} target="_blank" rel="noreferrer"
                  className="mt-2 text-xs font-bold flex items-center gap-1 text-purple-600 hover:underline">
                  <Eye className="w-3 h-3" /> Abrir imagem original
                </a>
              </div>
            ) : (
              <a href={proof.file_url} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 border-2 border-dashed rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all">
                <FileText className="w-10 h-10 text-gray-400" />
                <div>
                  <div className="font-bold text-sm">{proof.file_name || "Comprovativo.pdf"}</div>
                  <div className="text-xs text-purple-600 font-bold">Clique para abrir o documento →</div>
                </div>
              </a>
            )}
          </div>

          {/* Nota do admin */}
          {proof.status === "pending" && (
            <div>
              <label className="block text-xs font-bold mb-1 text-gray-600 uppercase tracking-wide">Nota (opcional — enviada ao cliente)</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={3}
                className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white"
                placeholder="Ex: Comprovativo aceite. / Por favor envie a transferência para o IBAN..." />
            </div>
          )}

          {/* Acções */}
          {proof.status === "pending" ? (
            <div className="flex flex-wrap gap-3">
              <button onClick={() => review.mutate({ status: "approved" })} disabled={review.isPending}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm bg-green-600 hover:bg-green-700 disabled:opacity-50 min-w-[140px]">
                {review.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                Aprovar Pagamento
              </button>
              <button onClick={() => review.mutate({ status: "rejected" })} disabled={review.isPending}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-black text-sm bg-red-600 hover:bg-red-700 disabled:opacity-50 min-w-[140px]">
                {review.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                Rejeitar
              </button>
            </div>
          ) : (
            <div className={`flex items-center gap-2 p-3 rounded-xl text-sm font-semibold ${proof.status === "approved" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
              {proof.status === "approved" ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {proof.status === "approved" ? "Pagamento aprovado" : "Pagamento rejeitado"}
              {proof.admin_note && <span className="text-xs opacity-70 ml-1">— {proof.admin_note}</span>}
            </div>
          )}

          {/* WhatsApp */}
          {clientPhone && (
            <div className="border-t pt-4">
              <div className="text-xs font-bold mb-2 uppercase tracking-wide text-gray-500">Notificar Cliente por WhatsApp</div>
              <div className="flex flex-wrap gap-2">
                <a href={waApproved} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-bold" style={{ background: "#25D366" }}>
                  <MessageCircle className="w-4 h-4" /> ✅ Enviar Aprovação
                </a>
                <a href={waRejected} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-700 text-sm font-bold border border-red-200 hover:bg-red-100">
                  <MessageCircle className="w-4 h-4" /> ❌ Enviar Rejeição
                </a>
              </div>
            </div>
          )}

          <button onClick={onClose} className="w-full py-2 rounded-xl border text-sm font-bold hover:bg-gray-50">Fechar</button>
        </div>
      </div>
    </div>
  );
}

export function PaymentsManager() {
  const { profile } = useAuth();
  const qc = useQueryClient();
  const [selected, setSelected] = useState<any>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  const { data: proofs = [], isLoading } = useQuery({
    queryKey: ["admin-payment-proofs"],
    queryFn: adminGetAllPaymentProofs,
    // ── Anti-loop config ──────────────────────────────────────────
    // Dados frescos por 1 min → evita refetch imediato ao montar/desmontar
    staleTime: 60_000,
    // Cache mantido 5 min após desmontar → preserva dados ao mudar de aba no admin
    gcTime: 5 * 60_000,
    // Polling estável a cada 60s (não reseta ao re-montar)
    refetchInterval: 60_000,
    // Sem refetch ao focar a janela do browser → elimina loop ao alt-tab
    refetchOnWindowFocus: false,
    // Apenas 1 retry em caso de erro de rede → evita storm de requests
    retry: 1,
  });

  const filtered = useMemo(
    () => filter === "all" ? proofs : proofs.filter((p: any) => p.status === filter),
    [proofs, filter]
  );
  const pendingCount = useMemo(
    () => proofs.filter((p: any) => p.status === "pending").length,
    [proofs]
  );

  return (
    <div>
      {selected && profile && (
        <ProofModal proof={selected} adminId={profile.id} onClose={() => setSelected(null)} />
      )}

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black" style={{ color: DARK }}>Comprovativos de Pagamento</h1>
          {pendingCount > 0 && (
            <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-black bg-yellow-100 text-yellow-700">
              ⚡ {pendingCount} pendente{pendingCount > 1 ? "s" : ""} para rever
            </span>
          )}
        </div>
        <button onClick={() => qc.invalidateQueries({ queryKey: ["admin-payment-proofs"] })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold hover:bg-gray-50">
          <RefreshCw className="w-4 h-4" /> Actualizar
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(["all", "pending", "approved", "rejected"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === f ? "text-white shadow-md" : "bg-white border text-gray-500 hover:border-purple-400"}`}
            style={filter === f ? { background: `linear-gradient(135deg, ${NAVY}, ${P})` } : {}}>
            {f === "all" ? `Todos (${proofs.length})` : f === "pending" ? `Pendentes (${proofs.filter((p: any) => p.status === "pending").length})` : f === "approved" ? `Aprovados (${proofs.filter((p: any) => p.status === "approved").length})` : `Rejeitados (${proofs.filter((p: any) => p.status === "rejected").length})`}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin" style={{ color: P }} /></div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: "#F5F3FF" }}>
                <tr>{["Comprovativo", "Cliente", "Pedido", "Total", "Enviado em", "Estado", "Acção"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-bold text-xs text-gray-500 whitespace-nowrap">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {filtered.map((p: any) => {
                  const isImage = p.file_type?.startsWith("image/") || /\.(jpg|jpeg|png|webp|gif)$/i.test(p.file_url ?? "");
                  return (
                    <tr key={p.id} className={`border-t hover:bg-gray-50 cursor-pointer ${p.status === "pending" ? "bg-yellow-50/30" : ""}`} onClick={() => setSelected(p)}>
                      <td className="px-4 py-3">
                        <div className="w-12 h-12 rounded-lg border overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
                          {isImage && p.file_url
                            ? <img src={p.file_url} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                            : <FileText className="w-6 h-6 text-gray-400" />
                          }
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-xs">{p.user_profiles?.full_name ?? "Guest"}<br /><span className="text-gray-400">{p.user_profiles?.phone ?? ""}</span></td>
                      <td className="px-4 py-3 font-mono text-xs font-bold" style={{ color: P }}>{p.orders?.order_number ?? "—"}</td>
                      <td className="px-4 py-3 font-bold text-xs">{p.orders?.total ? formatKz(p.orders.total) : "—"}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">{new Date(p.created_at).toLocaleDateString("pt-PT")}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_BADGE[p.status]}`}>
                          {p.status === "pending" ? <><Clock className="w-3 h-3 inline mr-1" />Pendente</> : STATUS_LABEL[p.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="px-3 py-1.5 rounded-lg text-xs font-bold border hover:bg-purple-50 transition-all" style={{ color: P }}>
                          <Eye className="w-3.5 h-3.5 inline mr-1" /> Ver
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-12 text-center text-gray-400">
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p>Nenhum comprovativo {filter !== "all" ? `"${STATUS_LABEL[filter]}"` : ""}.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
