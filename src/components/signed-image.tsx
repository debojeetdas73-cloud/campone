import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ImageIcon } from "lucide-react";

export function SignedImage({ bucket, path, className }: { bucket: string; path?: string | null; className?: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    if (!path) { setUrl(null); return; }
    supabase.storage.from(bucket).createSignedUrl(path, 3600).then(({ data }) => {
      if (!cancelled) setUrl(data?.signedUrl ?? null);
    });
    return () => { cancelled = true; };
  }, [bucket, path]);
  if (!path) return <div className={`bg-secondary flex items-center justify-center text-muted-foreground ${className ?? ""}`}><ImageIcon className="h-6 w-6" /></div>;
  if (!url) return <div className={`bg-secondary animate-pulse ${className ?? ""}`} />;
  return <img src={url} className={className} alt="" />;
}
