import { createFileRoute, Link } from "@tanstack/react-router";
import { useBrands } from "@/hooks/useProducts";

export const Route = createFileRoute("/marcas")({ component: Brands });

function Brands() {
  const { data: brands = [], isLoading } = useBrands();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Marcas oficiais</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">Trabalhamos diretamente com as principais marcas mundiais de TI e Redes, com certificações e garantia oficial em Angola.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {isLoading
          ? [1, 2, 3, 4, 5, 6, 7, 8].map(i => <div key={i} className="aspect-[4/3] bg-card border rounded-xl animate-pulse" />)
          : brands.map((b) => (
            <Link key={b.slug} to="/produtos" className="aspect-[4/3] bg-card border rounded-xl flex flex-col items-center justify-center hover:border-primary hover:shadow-elevated transition-all">
              {b.logo_url
                ? <img src={b.logo_url} alt={b.name} className="h-12 object-contain mb-2" />
                : <div className="text-2xl font-extrabold">{b.name}</div>
              }
              <div className="text-xs text-muted-foreground mt-1">Parceiro autorizado</div>
            </Link>
          ))
        }
      </div>
    </div>
  );
}
