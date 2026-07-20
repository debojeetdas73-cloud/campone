import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { uploadImage } from "@/lib/image-upload";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export function ImageUploader({
  bucket,
  userId,
  value,
  onChange,
  max = 4,
}: {
  bucket: string;
  userId: string;
  value: string[];
  onChange: (paths: string[]) => void;
  max?: number;
}) {
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previews, setPreviews] = useState<Record<string, string>>({});

  async function ensurePreview(path: string) {
    if (previews[path]) return;
    const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 3600);
    if (data?.signedUrl) setPreviews((p) => ({ ...p, [path]: data.signedUrl }));
  }
  value.forEach((p) => ensurePreview(p));

  async function handleFiles(files: FileList | null) {
    if (!files || !files.length) return;
    setBusy(true);
    try {
      const remaining = max - value.length;
      const arr = Array.from(files).slice(0, remaining);
      const paths: string[] = [];
      for (const f of arr) {
        const p = await uploadImage(bucket, userId, f);
        paths.push(p);
      }
      onChange([...value, ...paths]);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function remove(path: string) {
    await supabase.storage.from(bucket).remove([path]);
    onChange(value.filter((p) => p !== path));
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {value.map((path) => (
          <div key={path} className="relative aspect-square rounded-lg overflow-hidden bg-muted border border-border group">
            {previews[path] ? (
              <img src={previews[path]} alt="upload" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center"><Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /></div>
            )}
            <button
              type="button"
              onClick={() => remove(path)}
              className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        {value.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-xs text-muted-foreground hover:border-primary hover:text-primary transition"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ImagePlus className="h-4 w-4 mb-1" />Add</>}
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />
    </div>
  );
}

export function SignedImage({ bucket, path, className }: { bucket: string; path: string; className?: string }) {
  const [url, setUrl] = useState<string | null>(null);
  if (!url && path) {
    supabase.storage.from(bucket).createSignedUrl(path, 3600).then(({ data }) => {
      if (data?.signedUrl) setUrl(data.signedUrl);
    });
  }
  return url ? <img src={url} alt="" className={className} /> : <div className={className + " bg-muted animate-pulse"} />;
}
