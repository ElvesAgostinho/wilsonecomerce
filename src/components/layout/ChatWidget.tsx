import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { X, Send, ArrowUp, MessageSquare, Loader2 } from "lucide-react";

const P = "#6B21A8";
const NAVY = "#1A1F6E";
const DARK_TEXT = "#0F0B1E";

const SYSTEM_PROMPT = `Você é o assistente virtual da 3ADM — empresa angolana de TI fundada em junho de 2018, sediada na Centralidade do Sequele, Bloco 6, Luanda, Angola.
Serviços: Infraestrutura de TI, Segurança da Informação (pfSense, Sophos), CCTV, Redes & Wi-Fi, Nuvem Privada (OpenStack, OwnCloud), Desenvolvimento de Software (Dolibarr, Zimbra).
Parceiros: HP, Microsoft, OwnCloud, pfSense, Zimbra, Dolibarr, Sophos, OpenStack, Untangle, XigmaNAS, FreeNAS.
Contacto: (+244) 950 612 310 | comercial@3adm.co.ao | Seg-Sáb 08:00-17:00.
Responda sempre em Português de Angola, de forma profissional e concisa.`;

interface Message { role: "user" | "assistant"; content: string; }

const FALLBACKS = [
  "Obrigado! Para atendimento imediato: (+244) 950 612 310 ou comercial@3adm.co.ao",
  "A nossa equipa responde de Seg-Sáb, 08:00–17:00. WhatsApp: 950 612 310",
  "Para cotações e mais informações, contacte: comercial@3adm.co.ao",
];

/* ── Inner widget — only rendered on client ── */
function ChatWidgetInner() {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 1800);
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function startConversation() {
    setStarted(true);
    setShowBubble(false);
    if (messages.length === 0) {
      setMessages([{ role: "assistant", content: "Olá! 👋 Seja bem-vindo(a) à 3ADM. Em que posso ajudá-lo(a) hoje?" }]);
    }
    setOpen(true);
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const key = (import.meta as any).env?.VITE_OPENAI_API_KEY as string | undefined;
      if (key) {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "system", content: SYSTEM_PROMPT }, ...next],
            max_tokens: 350,
          }),
        });
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content ?? FALLBACKS[0];
        setMessages(p => [...p, { role: "assistant", content: reply }]);
      } else {
        await new Promise(r => setTimeout(r, 700));
        setMessages(p => [...p, { role: "assistant", content: FALLBACKS[next.length % FALLBACKS.length] }]);
      }
    } catch {
      setMessages(p => [...p, { role: "assistant", content: FALLBACKS[0] }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-5 z-40 w-11 h-11 rounded-full shadow-elevated flex items-center justify-center hover:scale-110 transition-transform"
          style={{ background: NAVY, color: "white" }}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">

        {/* Welcome bubble */}
        {showBubble && !open && (
          <div className="bg-white rounded-2xl shadow-elevated overflow-hidden"
            style={{ width: 290, border: "1px solid #E5E0F0", animation: "fadeSlideUp 0.3s ease" }}>
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{ background: `linear-gradient(135deg, ${P}, ${NAVY})` }}>
                <img src="/assets/logo-3adm.png" alt="3ADM"
                  style={{ width: 32, height: 32, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
              </div>
              <button onClick={() => setShowBubble(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-4 pb-4">
              <h3 className="font-black text-base mb-0.5" style={{ color: DARK_TEXT }}>
                Seja bem-vindo(a) à 3ADM
              </h3>
              <p className="text-sm text-gray-500 mb-3">Está a precisar de alguma ajuda?</p>
              <div className="rounded-xl border p-3 cursor-pointer hover:border-purple-300 transition-colors"
                style={{ borderColor: "#E5E0F0" }}
                onClick={startConversation}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[11px] font-semibold text-gray-400">Online agora</span>
                </div>
                <span className="font-black text-sm flex items-center gap-1" style={{ color: P }}>
                  Iniciar Conversa <span>›</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Chat window */}
        {open && (
          <div className="bg-white rounded-2xl shadow-elevated flex flex-col overflow-hidden"
            style={{ width: 330, height: 460, border: "1px solid #E5E0F0" }}>
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${P})` }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "rgba(255,255,255,0.15)" }}>
                <img src="/assets/logo-3adm.png" alt="3ADM"
                  style={{ width: 22, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-black text-white">Assistente 3ADM</div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[11px] text-white/60">Online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3" style={{ background: "#F8F6FF" }}>
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full mr-1.5 mt-0.5 flex items-center justify-center shrink-0"
                      style={{ background: P }}>
                      <span className="text-[8px] font-black text-white">3A</span>
                    </div>
                  )}
                  <div className="max-w-[78%] px-3 py-2 text-sm leading-relaxed rounded-2xl"
                    style={m.role === "user"
                      ? { background: P, color: "white", borderRadius: "18px 18px 4px 18px" }
                      : { background: "white", color: DARK_TEXT, borderRadius: "4px 18px 18px 18px", border: "1px solid #EDE9F8" }
                    }>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: P }}>
                    <span className="text-[8px] font-black text-white">3A</span>
                  </div>
                  <div className="bg-white px-3 py-2 rounded-2xl border" style={{ borderColor: "#EDE9F8" }}>
                    <Loader2 className="w-4 h-4 animate-spin" style={{ color: P }} />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-2.5 bg-white border-t" style={{ borderColor: "#EDE9F8" }}>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border" style={{ borderColor: "#EDE9F8" }}>
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendMessage()}
                  placeholder="Escreva a sua mensagem..."
                  className="flex-1 text-sm outline-none bg-transparent" />
                <button onClick={sendMessage} disabled={!input.trim() || loading}
                  className="w-7 h-7 rounded-lg flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-40"
                  style={{ background: P }}>
                  <Send className="w-3 h-3 text-white" />
                </button>
              </div>
              <div className="text-center mt-1.5 text-[10px] text-gray-400">3ADM · Assistente IA</div>
            </div>
          </div>
        )}

        {/* FAB */}
        <button
          onClick={() => { if (!started) startConversation(); else { setOpen(o => !o); setShowBubble(false); } }}
          className="w-14 h-14 rounded-full shadow-elevated flex items-center justify-center hover:scale-110 transition-transform relative"
          style={{ background: `linear-gradient(135deg, ${P}, ${NAVY})` }}
        >
          {open ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white" />}
          {!open && <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: P }} />}
        </button>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

/* ── SSR-safe wrapper ── */
export function ChatWidget() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <ChatWidgetInner />;
}
