/**
 * 3ADM — Payment Proof Uploader
 * Componente reutilizável para o cliente carregar o comprovativo de pagamento
 * Usado na página de confirmação do checkout e na conta do cliente
 */
import { useState, useRef, useCallback } from "react";
import { uploadPaymentProof, savePaymentProof, getPaymentProofs } from "@/services/content";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { whatsappLink } from "@/lib/format";
import { toast } from "sonner";
import {
  Upload, CheckCircle2, FileText, Loader2, X, Clock,
  MessageCircle, Image as ImageIcon, RefreshCw,
} from "lucide-react";

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? "244950612310";

const STATUS_INFO: Record<string, { label: string; color: string; icon: any }> = {
  pending:  { label: "Aguarda revisão",  color: "text-yellow-600 bg-yellow-50 border-yellow-200", icon: Clock },
  approved: { label: "Pagamento aprovado!", color: "text-green-600 bg-green-50 border-green-200",  icon: CheckCircle2 },
  rejected: { label: "Comprovativo rejeitado", color: "text-red-600 bg-red-50 border-red-200", icon: X },
};

interface Props {
  orderId: string;
  orderNumber: string;
  orderTotal?: number;
  compact?: boolean; // modo compacto para a página de conta
}

export function PaymentProofUploader({ orderId, orderNumber, orderTotal, compact }: Props) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: proofs = [], isLoading } = useQuery({
    queryKey: ["payment-proofs", orderId],
    queryFn: () => getPaymentProofs(orderId),
    enabled: Boolean(orderId),
  });

  const latestProof = proofs[0] as any;
  const canUpload = !latestProof || latestProof.status === "rejected"; // pode re-enviar se rejeitado

  const handleUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      toast.error("Apenas imagens (JPG, PNG, WebP) ou PDF são aceites.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Ficheiro demasiado grande. Máximo: 10 MB.");
      return;
    }

    setUploading(true);
    try {
      const url = await uploadPaymentProof(file, orderId, user?.id);
      await savePaymentProof(orderId, url, file.name, file.type, user?.id);
      qc.invalidateQueries({ queryKey: ["payment-proofs", orderId] });
      toast.success("✅ Comprovativo enviado com sucesso! Será confirmado em breve.");
    } catch (err: any) {
      toast.error(`Erro ao enviar: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }, [orderId, user, qc]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const waMsg = whatsappLink(
    `Olá 3ADM! Acabei de carregar o comprovativo de pagamento para o pedido *${orderNumber}*. Por favor confirme.`
  );

  if (isLoading) return <div className="flex justify-center p-4"><Loader2 className="w-5 h-5 animate-spin text-purple-500" /></div>;

  return (
    <div className={`space-y-4 ${compact ? "" : "bg-white rounded-2xl border p-6 shadow-sm"}`}>
      {!compact && (
        <div>
          <h3 className="font-black text-base mb-1" style={{ color: "#0F0B1E" }}>📎 Enviar Comprovativo de Pagamento</h3>
          <p className="text-xs text-gray-500">Após efectuar a transferência bancária ou Multicaixa Express, envie aqui o comprovativo.</p>
        </div>
      )}

      {/* Status do comprovativo atual */}
      {latestProof && (
        <div className={`flex items-start gap-3 p-4 rounded-xl border ${STATUS_INFO[latestProof.status]?.color ?? "bg-gray-50"}`}>
          {(() => {
            const si = STATUS_INFO[latestProof.status];
            if (!si) return null;
            const Icon = si.icon;
            return <Icon className="w-5 h-5 shrink-0 mt-0.5" />;
          })()}
          <div className="flex-1">
            <div className="font-black text-sm">{STATUS_INFO[latestProof.status]?.label}</div>
            {latestProof.admin_note && <div className="text-xs mt-0.5 opacity-80">Nota: {latestProof.admin_note}</div>}
            <div className="text-xs opacity-60 mt-0.5">Enviado em {new Date(latestProof.created_at).toLocaleDateString("pt-PT")}</div>
            {latestProof.status === "rejected" && (
              <div className="text-xs font-bold mt-1">Pode enviar um novo comprovativo abaixo ↓</div>
            )}
          </div>
          {/* Mini preview */}
          {latestProof.file_url && /\.(jpg|jpeg|png|webp)$/i.test(latestProof.file_url) && (
            <a href={latestProof.file_url} target="_blank" rel="noreferrer" className="shrink-0">
              <img src={latestProof.file_url} alt="" className="w-14 h-14 object-cover rounded-lg border" />
            </a>
          )}
        </div>
      )}

      {/* Upload zone */}
      {canUpload && (
        <div
          onClick={() => !uploading && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer transition-all select-none
            flex flex-col items-center justify-center gap-3 py-8 px-4 text-center
            ${dragOver ? "border-purple-500 bg-purple-50" : "border-gray-200 bg-gray-50 hover:border-purple-400 hover:bg-purple-50/50"}
            ${uploading ? "pointer-events-none opacity-60" : ""}
          `}
        >
          <input ref={inputRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={handleFile} />
          {uploading ? (
            <>
              <Loader2 className="w-10 h-10 animate-spin text-purple-500" />
              <p className="text-sm font-bold text-purple-700">A enviar comprovativo...</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">
                <Upload className="w-8 h-8 text-purple-500" />
              </div>
              <div>
                <p className="font-black text-sm text-gray-700">
                  {latestProof?.status === "rejected" ? "Enviar novo comprovativo" : "Arraste o comprovativo aqui"}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  ou <span className="text-purple-600 font-bold underline">clique para seleccionar</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">JPG · PNG · PDF · Máx. 10 MB</p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Alternativa: enviar por WhatsApp */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 border border-green-200">
        <MessageCircle className="w-5 h-5 text-green-600 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-green-800">Prefere enviar pelo WhatsApp?</p>
          <p className="text-xs text-green-600">Tire foto do comprovativo e envie directamente.</p>
        </div>
        <a href={waMsg} target="_blank" rel="noreferrer"
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-black"
          style={{ background: "#25D366" }}>
          WhatsApp
        </a>
      </div>
    </div>
  );
}
