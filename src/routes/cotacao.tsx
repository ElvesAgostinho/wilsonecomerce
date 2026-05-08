import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Paperclip, CheckCircle2, Loader2 } from "lucide-react";
import { createQuotation } from "@/services/content";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/cotacao")({ component: Cotacao });

const P = "#6B21A8", GOLD = "#F5C400", DARK = "#0F0B1E", NAVY = "#1A1F6E";
const SERVICES = ["Infraestrutura de Redes","Data Center & Servidores","Segurança & Firewall","Videovigilância CCTV","Cloud Privada","Desenvolvimento de Software","Outsourcing TI","Consultoria","Outro"];
const BUDGETS = ["Menos de $500","$500 – $2.000","$2.000 – $10.000","$10.000 – $50.000","Acima de $50.000","A definir"];

function Cotacao() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    full_name: profile?.full_name ?? "", email: user?.email ?? "", phone: profile?.phone ?? "",
    company: profile?.b2b_company ?? "", subject: "", description: "", service_type: "", budget_range: "",
  });

  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject || !form.description) { toast.error("Preencha todos os campos obrigatórios"); return; }
    setLoading(true);
    try {
      await createQuotation({ ...form, user_id: user?.id });
      setDone(true);
    } catch { toast.error("Erro ao enviar. Tente novamente."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen">
      <section className="py-16 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${NAVY}, #2D0E7A)` }}>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="text-xs font-black tracking-widest mb-3 uppercase" style={{ color: GOLD }}>ORÇAMENTO</div>
          <div className="w-12 h-1 mx-auto mb-5" style={{ background: GOLD }} />
          <h1 className="text-4xl font-black text-white uppercase mb-4">Solicitar Cotação</h1>
          <p className="text-white/60 max-w-xl mx-auto">Descreva o seu projecto e a nossa equipa técnica responderá em até 24 horas com uma proposta personalizada.</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6 max-w-3xl">
          {done ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
              <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: "#F0FDF4" }}>
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-black mb-3" style={{ color: DARK }}>Cotação Enviada!</h2>
              <p className="text-gray-500 mb-6">Recebemos o seu pedido. A nossa equipa técnica analisará e responderá em até 24 horas úteis.</p>
              <a href={`https://wa.me/244950612310?text=${encodeURIComponent("Olá 3ADM! Acabei de solicitar uma cotação. Posso falar com um especialista?")}`}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-black text-white text-sm"
                style={{ background: "#25D366" }}>
                Falar no WhatsApp
              </a>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <div className="p-6 border-b" style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                <h2 className="text-white font-black text-lg">Dados do Pedido</h2>
                <p className="text-white/60 text-sm">Campos com * são obrigatórios</p>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[{l:"Nome Completo *",k:"full_name"},{l:"Email *",k:"email"},{l:"Telefone / WhatsApp *",k:"phone"},{l:"Empresa",k:"company"}].map(({l,k}) => (
                    <div key={k}>
                      <label className="block text-sm font-semibold mb-1 text-gray-700">{l}</label>
                      <input value={(form as any)[k]} onChange={f(k as any)} className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary" required={l.includes("*")} />
                    </div>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-700">Tipo de Serviço</label>
                    <select value={form.service_type} onChange={f("service_type")} className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white">
                      <option value="">Seleccionar...</option>
                      {SERVICES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-700">Orçamento Previsto</label>
                    <select value={form.budget_range} onChange={f("budget_range")} className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary bg-white">
                      <option value="">Seleccionar...</option>
                      {BUDGETS.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Assunto *</label>
                  <input value={form.subject} onChange={f("subject")} required className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary" placeholder="Ex: Implementação de rede empresarial" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-700">Descrição do Projecto *</label>
                  <textarea value={form.description} onChange={f("description")} required rows={5}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary resize-none"
                    placeholder="Descreva detalhadamente o que precisa: número de utilizadores, localização, equipamentos actuais, requisitos específicos..." />
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-dashed text-sm text-gray-400">
                  <Paperclip className="w-4 h-4 shrink-0" />
                  <span>Para anexar ficheiros, envie por WhatsApp após o envio do formulário.</span>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-black text-white text-sm transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? "A enviar..." : "ENVIAR PEDIDO DE COTAÇÃO"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
