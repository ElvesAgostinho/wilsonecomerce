import { useEffect, useState } from "react";
import { MessageCircle, X, ArrowUp } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [top, setTop] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    const onScroll = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      {top && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-5 z-40 w-11 h-11 rounded-full bg-foreground text-background shadow-elevated flex items-center justify-center hover:opacity-90">
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {show && bubble && (
          <div className="bg-card border rounded-2xl shadow-elevated p-4 max-w-xs relative animate-in fade-in slide-in-from-bottom-4">
            <button onClick={() => setBubble(false)} className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-whatsapp text-white flex items-center justify-center"><MessageCircle className="w-4 h-4" /></div>
              <div>
                <div className="text-sm font-semibold">TechStore AO</div>
                <div className="text-xs text-success flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> online agora</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Olá! Precisa de ajuda ou quer solicitar uma cotação? Resposta em menos de 1 hora.</p>
          </div>
        )}
        <a href={whatsappLink()} target="_blank" rel="noreferrer"
          className="relative bg-whatsapp text-white rounded-full px-4 py-3 shadow-elevated flex items-center gap-2 hover:scale-105 transition-transform animate-pulse-ring">
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline text-sm font-medium">Falar no WhatsApp</span>
        </a>
      </div>
    </>
  );
}
