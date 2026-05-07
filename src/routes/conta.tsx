import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Heart, MapPin, User, LogOut, Lock, Loader2 } from "lucide-react";
import { useCart } from "@/store/cart";
import { useAuth } from "@/hooks/useAuth";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useState } from "react";
import { signIn, signUp } from "@/services/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/conta")({ component: Account });

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await signIn(email, password);
        toast.success("Bem-vindo de volta!");
      } else {
        await signUp(email, password, name);
        toast.success("Conta criada com sucesso! Verifique o seu email.");
      }
      onSuccess();
    } catch (err: any) {
      toast.error(err.message ?? "Erro ao autenticar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-card border rounded-2xl p-8 shadow-elevated">
      <div className="flex gap-2 mb-6">
        <button onClick={() => setMode("login")} className={`flex-1 py-2.5 rounded-lg font-semibold text-sm ${mode === "login" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>Entrar</button>
        <button onClick={() => setMode("register")} className={`flex-1 py-2.5 rounded-lg font-semibold text-sm ${mode === "register" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>Criar conta</button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div>
            <label className="block text-sm font-medium mb-1">Nome completo</label>
            <input value={name} onChange={e => setName(e.target.value)} required className="w-full border rounded-lg px-3 py-2.5 bg-background" placeholder="Wilson Ecommerce" />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border rounded-lg px-3 py-2.5 bg-background" placeholder="email@exemplo.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Senha</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} className="w-full border rounded-lg px-3 py-2.5 bg-background" placeholder="••••••••" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary-dark disabled:opacity-70 flex items-center justify-center gap-2">
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {mode === "login" ? "Entrar" : "Criar conta"}
        </button>
      </form>
    </div>
  );
}

function Account() {
  const { wishlist } = useCart();
  const { user, profile, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("orders");

  // Get wishlist products from DB
  const { data: allProducts = [] } = useProducts({ limit: 100 });
  const wished = allProducts.filter((p) => wishlist.includes(p.id));

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold mb-8 text-center">A minha conta</h1>
        <LoginForm onSuccess={() => {}} />
      </div>
    );
  }

  const navItems = [
    [User, "Perfil", "profile"],
    [Package, "Os meus pedidos", "orders"],
    [Heart, "Lista de desejos", "wishlist"],
    [MapPin, "Endereços", "addresses"],
    [Lock, "Alterar senha", "password"],
  ] as const;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">A minha conta</h1>
      <div className="grid lg:grid-cols-[240px_1fr] gap-6">
        <aside className="bg-card border rounded-xl p-3 h-fit space-y-1">
          <div className="px-3 py-2 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-2">
              {profile.full_name?.[0]?.toUpperCase() ?? "U"}
            </div>
            <div className="font-semibold text-sm">{profile.full_name}</div>
            <div className="text-xs text-muted-foreground capitalize">{profile.role}</div>
          </div>
          {navItems.map(([Icon, label, tab]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-accent ${activeTab === tab ? "bg-accent text-primary font-semibold" : ""}`}>
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
          <button onClick={() => signOut()} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-accent text-destructive mt-2">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </aside>

        <div className="space-y-6">
          {activeTab === "profile" && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Dados do perfil</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Nome completo", value: profile.full_name },
                  { label: "Email", value: user.email ?? "" },
                  { label: "Telefone", value: profile.phone ?? "Não definido" },
                  { label: "Província", value: profile.province ?? "Não definida" },
                  { label: "WhatsApp", value: profile.whatsapp ?? "Não definido" },
                  { label: "Tipo de conta", value: profile.role },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">{f.label}</label>
                    <div className="border rounded-lg px-3 py-2 text-sm bg-secondary">{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Histórico de pedidos</h2>
              <div className="text-center py-12 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Ainda não tem pedidos.</p>
                <Link to="/produtos" className="text-primary font-semibold mt-2 inline-block">Explorar produtos →</Link>
              </div>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Lista de desejos ({wished.length})</h2>
              {wished.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {wished.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Heart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p>A sua lista de desejos está vazia. <Link to="/produtos" className="text-primary font-semibold">Explorar produtos →</Link></p>
                </div>
              )}
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Endereços de entrega</h2>
              <div className="text-center py-12 text-muted-foreground">
                <MapPin className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>Nenhum endereço guardado.</p>
              </div>
            </div>
          )}

          {activeTab === "password" && (
            <div className="bg-card border rounded-xl p-5">
              <h2 className="font-bold mb-4">Alterar senha</h2>
              <div className="space-y-3 max-w-sm">
                <div><label className="block text-sm font-medium mb-1">Nova senha</label><input type="password" className="w-full border rounded-lg px-3 py-2" /></div>
                <div><label className="block text-sm font-medium mb-1">Confirmar nova senha</label><input type="password" className="w-full border rounded-lg px-3 py-2" /></div>
                <button className="bg-primary text-primary-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark">Guardar</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
