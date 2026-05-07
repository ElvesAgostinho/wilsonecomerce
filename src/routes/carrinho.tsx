import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { cartActions, cartTotals, useCart } from "@/store/cart";
import { formatKz } from "@/lib/format";

export const Route = createFileRoute("/carrinho")({ component: Cart });

function Cart() {
  const { items } = useCart();
  const t = cartTotals(items);

  if (items.length === 0) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="text-2xl font-bold mb-2">O seu carrinho está vazio</h1>
      <p className="text-muted-foreground mb-6">Explore o nosso catálogo e adicione produtos.</p>
      <Link to="/produtos" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">Ver produtos</Link>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-extrabold mb-6">Carrinho ({items.length})</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <div className="space-y-3">
          {items.map((it) => (
            <div key={it.product.id} className="bg-card border rounded-xl p-4 flex gap-4">
              <img src={(it.product as any).main_image ?? it.product.image ?? ""} alt={it.product.name} className="w-24 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">{it.product.brand}</div>
                <Link to="/produto/$id" params={{ id: it.product.id }} className="font-medium hover:text-primary line-clamp-2">{it.product.name}</Link>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border rounded-lg">
                    <button onClick={() => cartActions.setQty(it.product.id, it.qty - 1)} className="px-3 py-1.5">−</button>
                    <span className="px-3 font-semibold">{it.qty}</span>
                    <button onClick={() => cartActions.setQty(it.product.id, it.qty + 1)} className="px-3 py-1.5">+</button>
                  </div>
                  <div className="font-bold text-primary">{formatKz(it.product.price * it.qty)}</div>
                </div>
              </div>
              <button onClick={() => cartActions.remove(it.product.id)} className="text-muted-foreground hover:text-destructive self-start">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="bg-card border rounded-xl p-4 flex gap-2">
            <input placeholder="Cupão de desconto" className="flex-1 border rounded-lg px-3 py-2 text-sm" />
            <button className="bg-foreground text-background px-4 rounded-lg text-sm font-semibold">Aplicar</button>
          </div>
        </div>

        <div className="bg-card border rounded-xl p-5 h-fit lg:sticky lg:top-32 space-y-3">
          <h3 className="font-bold">Resumo do pedido</h3>
          <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatKz(t.subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span>Entrega</span><span>{t.shipping === 0 ? "Grátis" : formatKz(t.shipping)}</span></div>
          <div className="flex justify-between text-sm"><span>IVA (14%)</span><span>{formatKz(t.iva)}</span></div>
          <div className="border-t pt-3 flex justify-between font-bold text-lg"><span>Total</span><span className="text-primary">{formatKz(t.total)}</span></div>
          <Link to="/checkout" className="block text-center bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary-dark">Finalizar compra</Link>
          <Link to="/produtos" className="block text-center border font-semibold py-3 rounded-lg hover:bg-accent">Continuar a comprar</Link>
        </div>
      </div>
    </div>
  );
}
