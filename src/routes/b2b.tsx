import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/format";
import { useBrands } from "@/hooks/useProducts";

export const Route = createFileRoute("/b2b")({ component: B2B });

function B2B() {
  const { data: brands = [] } = useBrands();

  return (
    <div>
      <section className="bg-gradient-dark text-dark-foreground py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="inline-block bg-primary/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">EMPRESAS · B2B</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Soluções completas para empresas em Angola</h1>
          <p className="text-dark-foreground/80 text-lg">Projetos chave-na-mão, descontos por volume e suporte técnico dedicado para o seu negócio.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {[
          { t: "Preços especiais", d: "Descontos progressivos por volume e condições preferenciais para parceiros recorrentes." },
          { t: "Suporte dedicado", d: "Gestor de conta exclusivo, atendimento prioritário e SLA garantido." },
          { t: "Projetos turnkey", d: "Levantamento, fornecimento, instalação, configuração e manutenção." },
        ].map((b) => (
          <div key={b.t} className="bg-card border rounded-xl p-6">
            <CheckCircle2 className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-bold text-lg mb-2">{b.t}</h3>
            <p className="text-sm text-muted-foreground">{b.d}</p>
          </div>
        ))}
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-card border rounded-2xl p-6">
            <h2 className="text-2xl font-extrabold mb-4">Pedido de cotação</h2>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              {["Nome da empresa", "NIF", "Sector de atividade", "Nome do responsável", "Email", "Telefone WhatsApp"].map((l) => (
                <div key={l}>
                  <label className="block text-sm font-medium mb-1">{l}</label>
                  <input className="w-full border rounded-lg px-3 py-2" />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium mb-1">Tipo de projeto</label>
                <select className="w-full border rounded-lg px-3 py-2 bg-card">
                  <option>Rede empresarial</option><option>CCTV / Segurança</option><option>Servidores / Datacenter</option><option>Wi-Fi corporativo</option><option>Outro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Descrição do projeto</label>
                <textarea className="w-full border rounded-lg px-3 py-2" rows={4} />
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button type="submit" className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary-dark">Enviar pedido de cotação</button>
                <a href={whatsappLink("Olá, gostaria de uma cotação empresarial.")} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-whatsapp text-white font-semibold py-3 px-4 rounded-lg">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </form>
          </div>

          <div>
            <h3 className="font-bold mb-4">Empresas que confiam em nós</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {["Sonangol", "BFA", "BAI", "Unitel", "Movicel", "TAAG"].map((c) => (
                <div key={c} className="aspect-video bg-card border rounded-lg flex items-center justify-center font-bold text-muted-foreground">{c}</div>
              ))}
            </div>
            <h3 className="font-bold mb-4">Marcas que distribuímos</h3>
            <div className="flex flex-wrap gap-2">
              {brands.map((b) => <span key={b.slug} className="px-3 py-1.5 bg-secondary rounded-full text-sm font-medium">{b.name}</span>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
