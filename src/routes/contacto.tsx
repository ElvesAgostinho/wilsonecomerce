import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/lib/format";
import { toast } from "sonner";
import { createQuotation } from "@/services/content";

export const Route = createFileRoute("/contacto")({ component: Contacto });

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const GOLD = "#F5C400";
const DARK = "#0F0B1E";

function Contacto() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", assunto: "", mensagem: "", empresa: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.telefone || !form.assunto) {
      toast.error("Preencha todos os campos obrigatórios (Nome, Email, Telefone e Assunto).");
      return;
    }
    setLoading(true);
    try {
      // 1. Guardar na BD (aparece no painel admin → Cotações)
      await createQuotation({
        full_name: form.nome,
        email: form.email,
        phone: form.telefone,
        company: form.empresa || undefined,
        subject: form.assunto,
        description: form.mensagem,
        service_type: form.assunto,
      });

      // 2. Também abrir WhatsApp como confirmação
      const waMsg = `Olá 3ADM!%0A%0ANome: ${form.nome}%0ATelefone: ${form.telefone}%0AAssunto: ${form.assunto}%0AMensagem: ${form.mensagem}`;
      window.open(`https://wa.me/244950612310?text=${waMsg}`, "_blank");

      setSent(true);
      toast.success("✅ Mensagem enviada! Recebemos a sua cotação.");
    } catch (err: any) {
      toast.error(`Erro ao enviar: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }} className="relative overflow-hidden py-16">
        <div className="absolute inset-0 opacity-10 dots-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: GOLD }}>3ADM</div>
          <div className="w-12 h-1 mx-auto mb-4" style={{ background: GOLD }} />
          <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-3">CONTACTOS</h1>
          <p className="text-white/70 max-w-xl mx-auto">Estamos prontos para responder às suas questões e apresentar as melhores soluções tecnológicas.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40h1440V20C1200 40 960 0 720 20 480 40 240 0 0 20z" fill="white" /></svg>
        </div>
      </section>

      {/* Info cards */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { Icon: MapPin, t: "Endereço", v: "Centralidade do Sequele\nBloco 6, Luanda, Angola" },
              { Icon: Phone, t: "Telefone", v: "(+244) 950 612 310" },
              { Icon: Mail, t: "Email", v: "comercial@3adm.co.ao" },
              { Icon: Clock, t: "Horário", v: "Segunda – Sábado\n08:00 – 17:00" },
            ].map(({ Icon, t, v }) => (
              <div key={t} className="rounded-2xl p-5 text-center border hover:shadow-elevated transition-all hover:-translate-y-1"
                style={{ borderColor: "#E5E0F0" }}>
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: "#F0EDF8" }}>
                  <Icon className="w-6 h-6" style={{ color: P }} />
                </div>
                <div className="font-black text-xs uppercase tracking-wide mb-1" style={{ color: DARK }}>{t}</div>
                <div className="text-sm text-gray-500 whitespace-pre-line">{v}</div>
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-white rounded-2xl border p-8" style={{ borderColor: "#E5E0F0" }}>
              <div className="text-xs font-black tracking-widest mb-2 uppercase" style={{ color: P }}>FORMULÁRIO</div>
              <div className="w-10 h-1 mb-4" style={{ background: GOLD }} />
              <h2 className="text-2xl font-black uppercase mb-5" style={{ color: DARK }}>ENVIE UMA MENSAGEM</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-4">
                    <CheckCircle2 className="w-16 h-16" style={{ color: P }} />
                    <div className="text-center">
                      <h3 className="text-xl font-black mb-1" style={{ color: DARK }}>Mensagem enviada!</h3>
                      <p className="text-gray-500 text-sm">Recebemos a sua mensagem e iremos responder em breve via WhatsApp.</p>
                    </div>
                    <button type="button" onClick={() => { setSent(false); setForm({ nome: "", email: "", telefone: "", assunto: "", mensagem: "", empresa: "" }); }}
                      className="px-6 py-2.5 rounded-lg text-sm font-bold border hover:bg-gray-50">Nova mensagem</button>
                  </div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Nome *</label>
                        <input value={form.nome} onChange={f("nome")} required className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
                          style={{ borderColor: "#E5E0F0" }} placeholder="O seu nome" />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Telefone *</label>
                        <input value={form.telefone} onChange={f("telefone")} required className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
                          style={{ borderColor: "#E5E0F0" }} placeholder="+244 9XX XXX XXX" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Email *</label>
                        <input type="email" value={form.email} onChange={f("email")} required className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
                          style={{ borderColor: "#E5E0F0" }} placeholder="email@empresa.ao" />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Empresa</label>
                        <input value={form.empresa} onChange={f("empresa")} className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
                          style={{ borderColor: "#E5E0F0" }} placeholder="Nome da empresa (opcional)" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Assunto *</label>
                      <select value={form.assunto} onChange={f("assunto")} required className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none"
                        style={{ borderColor: "#E5E0F0" }}>
                        <option value="">Seleccione um assunto</option>
                        <option>Pedido de cotação de produto</option>
                        <option>Solicitação de serviço técnico</option>
                        <option>Projecto de rede</option>
                        <option>Suporte pós-venda</option>
                        <option>Parceria comercial</option>
                        <option>Outro</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wide mb-1.5" style={{ color: DARK }}>Mensagem *</label>
                      <textarea value={form.mensagem} onChange={f("mensagem")} required rows={4} className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400 resize-none"
                        style={{ borderColor: "#E5E0F0" }} placeholder="Descreva a sua necessidade..." />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 font-black text-sm py-3 rounded-lg text-white hover:opacity-90 transition-all disabled:opacity-60"
                        style={{ background: P }}>
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                        {loading ? "A ENVIAR..." : "ENVIAR MENSAGEM"}
                      </button>
                      <a href={whatsappLink("Olá 3ADM! Gostaria de saber mais sobre os vossos produtos e serviços.")} target="_blank" rel="noreferrer"
                        className="flex items-center justify-center gap-2 font-black text-sm py-3 px-5 rounded-lg text-white hover:opacity-90"
                        style={{ background: "#25D366" }}>
                        <MessageCircle className="w-4 h-4" /> WHATSAPP
                      </a>
                    </div>
                  </>
                )}
              </form>
            </div>

            {/* Map + info */}
            <div className="space-y-5">
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "#E5E0F0", height: "280px" }}>
                <iframe
                  title="3ADM Localização"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15753.07682897985!2d13.2127!3d-8.9035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f15cdc8d2c7b%3A0x850c1c6a3f468f0!2sCentralidade%20do%20Sequele!5e0!3m2!1spt!2sao!4v1620000000000!5m2!1spt!2sao"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
              </div>
              <div className="rounded-2xl p-6 text-white" style={{ background: `linear-gradient(135deg, ${P}, #4A1080)` }}>
                <h3 className="font-black text-sm uppercase tracking-wide mb-3">HORÁRIO DE ATENDIMENTO</h3>
                <div className="space-y-2 text-sm text-white/80">
                  <div className="flex justify-between">
                    <span>Segunda – Sexta</span>
                    <span className="font-bold" style={{ color: GOLD }}>08:00 – 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábado</span>
                    <span className="font-bold" style={{ color: GOLD }}>08:00 – 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingo</span>
                    <span className="font-bold text-white/40">Encerrado</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm text-white/70">
                  📍 Centralidade do Sequele, Bloco 6, Luanda
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
