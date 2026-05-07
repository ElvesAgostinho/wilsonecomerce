import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, ChevronDown } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export const Route = createFileRoute("/contacto")({ component: Contact });

const faqs = [
  { q: "Quais são os prazos de entrega?", a: "Em Luanda entregamos em 24-48h. Restante país entre 3 a 5 dias úteis." },
  { q: "Quais métodos de pagamento aceitam?", a: "Multicaixa Express, transferência BFA/BAI/BIC, TPA e dinheiro na entrega." },
  { q: "Os produtos têm garantia?", a: "Sim, garantia oficial do fabricante de 12 meses ou superior." },
  { q: "Fazem instalação?", a: "Sim, oferecemos serviços de instalação e configuração para empresas." },
];

function Contact() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">Suporte e contacto</h1>
      <p className="text-muted-foreground mb-8">Estamos aqui para ajudar. Resposta em menos de 1 hora em horário comercial.</p>

      <div className="grid md:grid-cols-4 gap-3 mb-10">
        {[
          { i: Phone, t: "Telefone", v: "+244 923 000 000" },
          { i: MessageCircle, t: "WhatsApp", v: "+244 923 000 000" },
          { i: Mail, t: "Email", v: "geral@techstore.ao" },
          { i: MapPin, t: "Endereço", v: "Talatona, Luanda" },
        ].map((c) => (
          <div key={c.t} className="bg-card border rounded-xl p-4 text-center">
            <c.i className="w-6 h-6 mx-auto text-primary mb-2" />
            <div className="text-xs text-muted-foreground">{c.t}</div>
            <div className="font-semibold text-sm">{c.v}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-extrabold mb-4">Perguntas frequentes</h2>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className="bg-card border rounded-lg">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full px-4 py-3 flex justify-between items-center text-left font-semibold">
                  {f.q} <ChevronDown className={`w-4 h-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <div className="px-4 pb-4 text-sm text-muted-foreground">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border rounded-xl p-6">
          <h2 className="text-xl font-extrabold mb-4">Envie-nos uma mensagem</h2>
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Nome" className="w-full border rounded-lg px-3 py-2" />
            <input placeholder="Email" className="w-full border rounded-lg px-3 py-2" />
            <input placeholder="Telefone" className="w-full border rounded-lg px-3 py-2" />
            <input placeholder="Assunto" className="w-full border rounded-lg px-3 py-2" />
            <textarea placeholder="Mensagem" rows={4} className="w-full border rounded-lg px-3 py-2" />
            <div className="flex gap-2">
              <button className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg">Enviar mensagem</button>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="bg-whatsapp text-white font-semibold py-3 px-4 rounded-lg flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
