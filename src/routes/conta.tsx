import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Heart, MapPin, User, LogOut, Lock } from "lucide-react";
import { useCart } from "@/store/cart";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/conta")({ component: Account });

function Account() {
  const { wishlist } = useCart();
  const wished = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">A minha conta</h1>
      <div className="grid lg:grid-cols-[240px_1fr] gap-6">
        <aside className="bg-card border rounded-xl p-3 h-fit space-y-1">
          {[
            [User, "Perfil"],
            [Package, "Os meus pedidos"],
            [Heart, "Lista de desejos"],
            [MapPin, "Endereços"],
            [Lock, "Alterar senha"],
            [LogOut, "Sair"],
          ].map(([Icon, l]: any, i) => (
            <button key={i} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-accent ${i === 1 ? "bg-accent text-primary font-semibold" : ""}`}>
              <Icon className="w-4 h-4" /> {l}
            </button>
          ))}
        </aside>

        <div className="space-y-6">
          <div className="bg-card border rounded-xl p-5">
            <h2 className="font-bold mb-4">Histórico de pedidos</h2>
            <div className="space-y-3">
              {[
                { id: "TS-184293", status: "Entregue", color: "bg-success", total: 285000, date: "12/04/2025" },
                { id: "TS-184129", status: "Em entrega", color: "bg-primary", total: 92000, date: "06/04/2025" },
                { id: "TS-183902", status: "Em processamento", color: "bg-warning", total: 145000, date: "02/04/2025" },
              ].map((o) => (
                <div key={o.id} className="border rounded-lg p-4 flex flex-wrap gap-3 justify-between items-center">
                  <div>
                    <div className="font-bold">{o.id}</div>
                    <div className="text-xs text-muted-foreground">{o.date}</div>
                  </div>
                  <span className={`text-xs font-bold text-white px-2 py-1 rounded ${o.color}`}>{o.status}</span>
                  <div className="font-bold text-primary">{new Intl.NumberFormat("pt-PT").format(o.total)} Kz</div>
                </div>
              ))}
            </div>
          </div>

          {wished.length > 0 && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Lista de desejos ({wished.length})</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {wished.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
          {wished.length === 0 && (
            <div className="bg-card border rounded-xl p-8 text-center">
              <Heart className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">A sua lista de desejos está vazia. <Link to="/produtos" className="text-primary font-semibold">Explorar produtos →</Link></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
