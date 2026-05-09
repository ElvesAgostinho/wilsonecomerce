import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Loader2, MessageCircle, User } from "lucide-react";
import { cartActions, cartTotals, useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";
import { useAuth } from "@/hooks/useAuth";
import { createOrder } from "@/services/orders";
import { toast } from "sonner";
import { whatsappLink } from "@/lib/format";
import { PaymentProofUploader } from "@/components/PaymentProofUploader";

export const Route = createFileRoute("/checkout")({ component: Checkout });

const PROVINCES = [
  "Luanda", "Benguela", "Huambo", "Lubango", "Soyo", "Cabinda", "Malanje",
  "Huíla", "Namibe", "Bié", "Cuanza Sul", "Cuanza Norte", "Uíge", "Zaire",
];

const steps = ["Dados", "Entrega", "Pagamento", "Confirmação"];

function Checkout() {
  const { items } = useCart();
  const { user, profile } = useAuth();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [payment, setPayment] = useState("multicaixa");

  // Form state
  const [form, setForm] = useState({
    full_name: profile?.full_name ?? "", 
    email: user?.email ?? "", 
    phone: profile?.phone ?? "", 
    nif: "",
    province: profile?.province ?? "Luanda", 
    city: "", 
    street: "", 
    reference: "", 
    notes: "",
    delivery: "domicilio",
  });

  const t = cartTotals(items);
  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleConfirm = async () => {
    if (items.length === 0) { toast.error("O carrinho está vazio"); return; }
    setLoading(true);
    try {
      const { order_number, order } = await createOrder({
        user_id: user?.id,
        items: items.map(it => ({
          product_id: it.product.id,
          sku: it.product.sku,
          name: it.product.name,
          image: (it.product as any).main_image ?? (it.product as any).image,
          qty: it.qty,
          unit_price: it.product.price,
        })),
        subtotal: t.subtotal,
        shipping_cost: t.shipping,
        discount: 0,
        iva: t.iva,
        total: t.total,
        payment_method: payment as any,
        shipping_addr: {
          full_name: form.full_name,
          phone: form.phone,
          province: form.province,
          city: form.city,
          street: form.street,
          reference: form.reference,
        },
        notes: form.notes,
      });
      setConfirmedOrder(order_number);
      setConfirmedOrderId(order?.id ?? null);
      cartActions.clear();
      setStep(3);
    } catch (err: any) {
      toast.error(err.message ?? "Erro ao criar pedido. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mb-6">
          <User className="w-10 h-10 text-purple-600" />
        </div>
        <h1 className="text-3xl font-black mb-3" style={{ color: "#0F0B1E" }}>Login Necessário</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          Para finalizar a sua compra e garantirmos o histórico e segurança dos seus pedidos, é necessário ter uma conta.
        </p>
        <Link to="/conta" className="bg-purple-700 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-purple-800 transition-all shadow-md">
          Entrar ou Criar Conta
        </Link>
      </div>
    );
  }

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
              {[
                { label: "Nome completo *", key: "full_name" as const },
                { label: "Email *", key: "email" as const },
                { label: "Telefone WhatsApp *", key: "phone" as const },
                { label: "NIF (opcional)", key: "nif" as const },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm font-medium mb-1">{label}</label>
                  <input value={form[key]} onChange={f(key)} className="w-full border rounded-lg px-3 py-2 bg-background" />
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
                  <select value={form.province} onChange={f("province")} className="w-full border rounded-lg px-3 py-2 bg-card">
                    {PROVINCES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Município / Cidade</label>
                  <input value={form.city} onChange={f("city")} className="w-full border rounded-lg px-3 py-2 bg-background" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Endereço / Rua</label>
                <input value={form.street} onChange={f("street")} className="w-full border rounded-lg px-3 py-2 bg-background" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ponto de referência</label>
                <input value={form.reference} onChange={f("reference")} className="w-full border rounded-lg px-3 py-2 bg-background" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Observações</label>
                <textarea value={form.notes} onChange={f("notes")} className="w-full border rounded-lg px-3 py-2 bg-background" rows={2} />
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                {["Entrega ao domicílio", "Levantamento em loja"].map((m) => (
                  <label key={m} className={`border rounded-lg p-3 cursor-pointer hover:border-primary ${form.delivery === m ? "border-primary bg-accent" : ""}`}>
                    <input type="radio" name="delivery" checked={form.delivery === m} onChange={() => setForm(p => ({ ...p, delivery: m }))} className="mr-2" />{m}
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

          {step === 3 && confirmedOrder && (
            <div className="space-y-6 py-6">
              {/* Success header */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-success text-success-foreground rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold mb-2">Pedido confirmado!</h2>
                <p className="text-muted-foreground mb-1">Número do pedido</p>
                <div className="text-2xl font-bold text-primary mb-3">{confirmedOrder}</div>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  A nossa equipa processará o seu pedido após confirmação do pagamento.
                </p>
              </div>

              {/* Instruções de pagamento */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-sm">
                <div className="font-black text-blue-800 mb-2">📋 Instruções de pagamento</div>
                <div className="space-y-1 text-blue-700 text-xs">
                  <p>✦ <strong>Multicaixa Express:</strong> 922 XXX XXX · Referência: {confirmedOrder}</p>
                  <p>✦ <strong>Transferência BFA/BAI:</strong> Solicite o IBAN por WhatsApp</p>
                  <p>✦ Após pagamento, envie o comprovativo abaixo ↓</p>
                </div>
              </div>

              {/* Upload comprovativo */}
              {confirmedOrderId && (
                <PaymentProofUploader
                  orderId={confirmedOrderId}
                  orderNumber={confirmedOrder}
                  orderTotal={cartTotals(items).total}
                />
              )}

              {/* Actions */}
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link to="/conta" className="bg-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold text-sm">Acompanhar pedido</Link>
                <a href={whatsappLink(`Olá, fiz o pedido ${confirmedOrder} e já enviei o comprovativo de pagamento. Por favor confirme.`)} target="_blank" rel="noreferrer"
                  className="bg-whatsapp text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 text-sm">
                  <MessageCircle className="w-4 h-4" /> Confirmar por WhatsApp
                </a>
                <Link to="/produtos" className="border px-5 py-3 rounded-xl font-semibold text-sm">Continuar a comprar</Link>
              </div>
            </div>
          )}

          {step < 3 && (
            <div className="flex justify-between mt-6">
              <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-5 py-2.5 border rounded-lg disabled:opacity-50">Voltar</button>
              {step < 2 ? (
                <button onClick={() => setStep(step + 1)} className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold">Continuar</button>
              ) : (
                <button onClick={handleConfirm} disabled={loading} className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center gap-2 disabled:opacity-70">
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loading ? "A processar..." : "Confirmar pedido"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-card border rounded-xl p-5 h-fit lg:sticky lg:top-32 space-y-3">
          <h3 className="font-bold">Resumo do pedido</h3>
          <div className="space-y-2 max-h-60 overflow-auto">
            {items.map((it) => (
              <div key={it.product.id} className="flex gap-2 text-sm">
                <img src={(it.product as any).main_image ?? (it.product as any).image} alt="" className="w-12 h-12 object-cover rounded" />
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
