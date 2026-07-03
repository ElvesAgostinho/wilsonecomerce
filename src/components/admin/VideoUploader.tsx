/**
 * 3ADM Admin — VideoUploader
 * Upload de vídeo para Supabase Storage (bucket: products/videos/)
 * Suporta URL externa (YouTube, Vimeo, link directo)
 */
import { useState, useRef, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { X, Video, Loader2, CheckCircle2, Link2, ExternalLink } from "lucide-react";

interface Props {
  value: string;
  onChange: (url: string) => void;
  maxMB?: number;
}

const BUCKET = "products";

function isYouTube(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function getYouTubeEmbedUrl(url: string) {
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function isVimeo(url: string) {
  return url.includes("vimeo.com");
}

function getVimeoEmbedUrl(url: string) {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}` : null;
}

export function VideoUploader({ value, onChange, maxMB = 100 }: Props) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(async (file: File) => {
    const allowed = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"];
    if (!allowed.includes(file.type)) {
      toast.error("Formato inválido. Use MP4, WebM ou MOV.");
      return;
    }
    if (file.size > maxMB * 1024 * 1024) {
      toast.error(`Vídeo demasiado grande. Máximo: ${maxMB} MB.`);
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "mp4";
      const filename = `videos/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from(BUCKET)
        .upload(filename, file, { upsert: false, contentType: file.type });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
      onChange(data.publicUrl);
      toast.success("Vídeo carregado com sucesso!");
    } catch (err: any) {
      toast.error(`Erro ao carregar vídeo: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }, [maxMB, onChange]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  const handleUrlConfirm = () => {
    if (urlDraft.trim()) {
      onChange(urlDraft.trim());
      setShowUrlInput(false);
      setUrlDraft("");
    }
  };

  const renderPreview = () => {
    if (!value) return null;
    const ytEmbed = isYouTube(value) ? getYouTubeEmbedUrl(value) : null;
    const vmEmbed = isVimeo(value) ? getVimeoEmbedUrl(value) : null;

    return (
      <div className="relative rounded-xl overflow-hidden border-2 border-purple-200 bg-black">
        {ytEmbed ? (
          <iframe src={ytEmbed} className="w-full aspect-video" allowFullScreen title="YouTube preview" />
        ) : vmEmbed ? (
          <iframe src={vmEmbed} className="w-full aspect-video" allowFullScreen title="Vimeo preview" />
        ) : (
          <video src={value} controls className="w-full aspect-video max-h-48 object-contain bg-black" />
        )}
        <div className="px-3 py-2 bg-gray-900/90 text-xs text-white/70 flex items-center gap-1.5">
          {isYouTube(value) ? "📺 YouTube" : isVimeo(value) ? "🎬 Vimeo" : "🎥 Vídeo directo"}
          <a href={value} target="_blank" rel="noreferrer" className="ml-auto hover:text-white">
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {value && renderPreview()}

      {!value && (
        <div
          onClick={() => !uploading && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl cursor-pointer transition-all select-none
            flex flex-col items-center justify-center gap-2 py-8
            ${dragOver ? "border-purple-500 bg-purple-50 scale-[1.01]" : "border-gray-200 bg-gray-50 hover:border-purple-400 hover:bg-purple-50/50"}
            ${uploading ? "pointer-events-none opacity-70" : ""}
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            className="hidden"
            onChange={handleFile}
          />
          {uploading ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
              <p className="text-sm font-bold text-purple-700">A carregar vídeo...</p>
              <p className="text-xs text-gray-400">Pode demorar alguns segundos</p>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">
                <Video className="w-7 h-7 text-purple-500" />
              </div>
              <div className="text-center">
                <p className="text-sm font-black text-gray-700">
                  Arraste o vídeo aqui ou <span className="text-purple-600 underline">clique para seleccionar</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">MP4, WebM, MOV · Máx. {maxMB} MB</p>
              </div>
            </>
          )}
        </div>
      )}

      {!value && (
        <div>
          {!showUrlInput ? (
            <button
              type="button"
              onClick={() => setShowUrlInput(true)}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-600 transition-colors"
            >
              <Link2 className="w-3 h-3" />
              Ou usar URL do YouTube / Vimeo / link directo
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                type="url"
                value={urlDraft}
                onChange={e => setUrlDraft(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleUrlConfirm()}
                placeholder="https://youtube.com/watch?v=... ou link directo de vídeo"
                autoFocus
                className="flex-1 border rounded-xl px-3 py-2 text-xs outline-none focus:border-purple-400"
              />
              <button
                type="button"
                onClick={handleUrlConfirm}
                className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-700"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => { setShowUrlInput(false); setUrlDraft(""); }}
                className="px-3 py-2 rounded-xl text-xs border hover:bg-gray-50"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          )}
        </div>
      )}

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors"
        >
          <X className="w-3 h-3" /> Remover e substituir vídeo
        </button>
      )}
    </div>
  );
}
