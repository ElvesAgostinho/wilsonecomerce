/**
 * 3ADM Admin — ImageUploader
 * Drag & drop / click-to-upload para Supabase Storage
 * Retorna URL pública que é salva no produto.
 */
import { useState, useRef, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Upload, X, Image as ImageIcon, Loader2, CheckCircle2 } from "lucide-react";

interface Props {
  value: string;               // URL actual
  onChange: (url: string) => void;
  bucket?: string;             // default: "products"
  folder?: string;             // sub-pasta no bucket
}

const BUCKET = "products";

export function ImageUploader({ value, onChange, bucket = BUCKET, folder = "products" }: Props) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(async (file: File) => {
    // Validate
    if (!file.type.startsWith("image/")) {
      toast.error("Apenas ficheiros de imagem são permitidos.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Imagem demasiado grande. Máximo: 5 MB.");
      return;
    }

    setUploading(true);
    try {
      // Unique filename: folder/timestamp-randomhex.ext
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const filename = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from(bucket)
        .upload(filename, file, { upsert: false, contentType: file.type });

      if (upErr) throw upErr;

      const { data } = supabase.storage.from(bucket).getPublicUrl(filename);
      onChange(data.publicUrl);
      toast.success("Imagem carregada com sucesso!");
    } catch (err: any) {
      toast.error(`Erro ao carregar imagem: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }, [bucket, folder, onChange]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = ""; // reset so same file can be re-selected
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  const handleRemove = async () => {
    // Optionally delete from storage if it's our bucket
    if (value.includes(`/${bucket}/`)) {
      const path = value.split(`/${bucket}/`)[1];
      if (path) await supabase.storage.from(bucket).remove([path]);
    }
    onChange("");
  };

  return (
    <div className="space-y-3">
      {/* Drop Zone */}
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
          accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />

        {uploading ? (
          <>
            <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            <p className="text-sm font-bold text-purple-700">A carregar imagem...</p>
          </>
        ) : value ? (
          <>
            <CheckCircle2 className="w-7 h-7 text-green-500" />
            <p className="text-sm font-bold text-green-700">Imagem carregada</p>
            <p className="text-xs text-gray-400">Clique ou arraste para substituir</p>
          </>
        ) : (
          <>
            <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">
              <Upload className="w-7 h-7 text-purple-500" />
            </div>
            <div className="text-center">
              <p className="text-sm font-black text-gray-700">
                Arraste a foto aqui ou <span className="text-purple-600 underline">clique para seleccionar</span>
              </p>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP · Máx. 5 MB</p>
            </div>
          </>
        )}
      </div>

      {/* Preview + Remove */}
      {value && (
        <div className="relative group inline-block">
          <img
            src={value}
            alt="Preview"
            className="h-28 w-28 object-cover rounded-xl border-2 border-purple-200 shadow-sm"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://placehold.co/112x112/F5F0FF/6B21A8?text=Erro";
            }}
          />
          <button
            type="button"
            onClick={handleRemove}
            title="Remover imagem"
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <p className="text-[10px] text-gray-400 mt-1 truncate max-w-[112px]">
            {value.includes("supabase") ? "✓ Supabase Storage" : "🔗 URL Externa"}
          </p>
        </div>
      )}

      {/* URL manual fallback */}
      <details className="group">
        <summary className="text-xs text-gray-400 cursor-pointer hover:text-purple-600 list-none flex items-center gap-1 select-none">
          <ImageIcon className="w-3 h-3" />
          Ou inserir URL manualmente
        </summary>
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://exemplo.com/imagem.jpg"
          className="mt-2 w-full border rounded-xl px-3 py-2 text-xs outline-none focus:border-purple-400"
        />
      </details>
    </div>
  );
}
