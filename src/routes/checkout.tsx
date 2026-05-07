import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";
import { cartActions, cartTotals, useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";
import { provinces } from "@/data/catalog";

export const Route = createFileRoute("/checkout")({ component: Checkout });

const steps = ["Dados", "Entrega", "Pagamento", "Confirmação"];

function Checkout() {
  const { items } = useCart();
  const [step, setStep] = useState(0);
  const [payment, setPayment] = useState("multicaixa");
  const t = cartTotals(items);
  const orderId = "TS-" + Math.floor(Math.random() * 900000 + 100000);

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-extrabold mb-6">Finalizar compra</h1>

      <div className="flex items-center justify-between mb-8 max-w-2xl">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`ml-2 text-sm hidden sm:inline ${i === step ? "font-semibold" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-primary" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="bg-card border rounded-xl p-6">
          {step === 0 && (
            <div className="space-y-3">
              <h2 className="font-bold text-lg mb-2">Dados pessoais</h2>
              {["Nome completo", "Email", "Telefone WhatsApp", "NIF (opcional)"].map((l) => (
                <div key={l}>
                  <label className="block text-sm font-medium mb-1">{l}</label>
                  <input className="w-full border rounded-lg px-3 py-2" />
                </div>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="space-y-3">
              <h2 className="font-bold text-lg mb-2">Endereço de entrega</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Província</label>
                  <select className="w-full border rounded-lg px-3 py-2 bg-card">{provinces.map(p => <option key={p}>{p}</option>)}</select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Município</label>
                  <input className="w-full border rounded-lg px-3 py-2" />
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Endereço</label><input className="w-full border rounded-lg px-3 py-2" /></div>
              <div><label className="block text-sm font-medium mb-1">Ponto de referência</label><input className="w-full border rounded-lg px-3 py-2" /></div>
              <div><label className="block text-sm font-medium mb-1">Observações</label><textarea className="w-full border rounded-lg px-3 py-2" rows={2} /></div>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                {["Entrega ao domicílio", "Levantamento em loja"].map((m) => (
                  <label key={m} className="border rounded-lg p-3 cursor-pointer hover:border-primary">
                    <input type="radio" name="delivery" defaultChecked={m === "Entrega ao domicílio"} className="mr-2" />{m}
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              <h2 className="font-bold text-lg mb-2">Método de pagamento</h2>
              {[
                ["multicaixa", "Multicaixa Express"],
                ["bfa", "Transferência BFA"],
                ["bai", "Transferência BAI"],
                ["bic", "Transferência BIC"],
                ["tpa", "TPA na entrega"],
                ["dinheiro", "Dinheiro na entrega"],
              ].map(([k, l]) => (
                <label key={k} className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer ${payment === k ? "border-primary bg-accent" : ""}`}>
                  <input type="radio" name="pay" checked={payment === k} onChange={() => setPayment(k)} />
                  <span className="font-medium">{l}</span>
                </label>
              ))}
            </div>
          )}
          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto bg-success text-success-foreground rounded-full flex items-center justify-center mb-4"><Check className="w-8 h-8" /></div>
              <h2 className="text-2xl font-extrabold mb-2">Pedido confirmado!</h2>
              <p className="text-muted-foreground mb-1">Número do pedido</p>
              <div className="text-2xl font-bold text-primary mb-4">{orderId}</div>
              <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">Receberá uma confirmação por WhatsApp e email com instruções de pagamento. A nossa equipa entrará em contacto em até 1 hora.</p>
              <div className="flex justify-center gap-3">
                <Link to="/conta" onClick={() => cartActions.clear()} className="bg-primary text-primary-foreground px-5 py-3 rounded-lg font-semibold">Acompanhar pedido</Link>
                <Link to="/produtos" className="border px-5 py-3 rounded-lg font-semibold">Continuar a comprar</Link>
              </div>
            </div>
          )}

          {step < 3 && (
            <div className="flex justify-between mt-6">
              <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-5 py-2.5 border rounded-lg disabled:opacity-50">Voltar</button>
              <button onClick={() => setStep(step + 1)} className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold">{step === 2 ? "Confirmar pedido" : "Continuar"}</button>
            </div>
          )}
        </div>

        <div className="bg-card border rounded-xl p-5 h-fit lg:sticky lg:top-32 space-y-3">
          <h3 className="font-bold">Resumo</h3>
          <div className="space-y-2 max-h-60 overflow-auto">
            {items.map((it) => (
              <div key={it.product.id} className="flex gap-2 text-sm">
                <img src={it.product.image} alt="" className="w-12 h-12 object-cover rounded" />
                <div className="flex-1">
                  <div className="line-clamp-1">{it.product.name}</div>
                  <div className="text-xs text-muted-foreground">{it.qty}x · {formatKz(it.product.price)}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatKz(t.subtotal)}</span></div>
            <div className="flex justify-between"><span>Entrega</span><span>{t.shipping === 0 ? "Grátis" : formatKz(t.shipping)}</span></div>
            <div className="flex justify-between"><span>IVA (14%)</span><span>{formatKz(t.iva)}</span></div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span className="text-primary">{formatKz(t.total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
