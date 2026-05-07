import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { categories } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground mt-16">
      <div className="container mx-auto px-4 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center font-bold">T</div>
            <div className="font-bold text-lg">TechStore <span className="text-primary">AO</span></div>
          </div>
          <p className="text-sm text-dark-foreground/70 mb-4">A referência número 1 em equipamentos de TI e Redes em Angola. Marcas oficiais, suporte técnico e entrega em todo o país.</p>
          <div className="flex gap-2">
            {[Facebook, Instagram, Linkedin, Youtube, MessageCircle].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"><Icon className="w-4 h-4" /></a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Empresa</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/70">
            <li><Link to="/contacto" className="hover:text-primary">Sobre nós</Link></li>
            <li><a href="#" className="hover:text-primary">Carreiras</a></li>
            <li><Link to="/blog" className="hover:text-primary">Blog técnico</Link></li>
            <li><Link to="/b2b" className="hover:text-primary">Parcerias B2B</Link></li>
            <li><a href="#" className="hover:text-primary">Programa de revendedores</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Categorias</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/70">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}><Link to="/produtos" className="hover:text-primary">{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contacto</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/70">
            <li className="flex gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> Talatona, Luanda, Angola</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 shrink-0 mt-0.5" /> +244 923 000 000</li>
            <li className="flex gap-2"><MessageCircle className="w-4 h-4 shrink-0 mt-0.5" /> WhatsApp 24/7</li>
            <li className="flex gap-2"><Mail className="w-4 h-4 shrink-0 mt-0.5" /> geral@techstore.ao</li>
            <li className="flex gap-2"><Clock className="w-4 h-4 shrink-0 mt-0.5" /> Seg-Sáb · 8h às 18h</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-dark-foreground/60">
          <div className="flex items-center gap-2">
            <span className="inline-block w-5 h-3.5 bg-gradient-to-b from-[#cc092f] via-[#cc092f] to-[#000000] rounded-sm" />
            © 2025 TechStore AO · NIF 5417000000 · Feito em Angola
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Cisco Partner", "Ubiquiti Authorized", "Dell Reseller", "HP Business"].map((s) => (
              <span key={s} className="px-2 py-1 rounded bg-white/10">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
