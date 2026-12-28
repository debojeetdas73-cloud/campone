import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Upload, ImageIcon } from "lucide-react";
import LogoCropper from "./LogoCropper";
import cropImage from "@/lib/cropImage";

type Props = {
    value: string;
    onChange: (url: string) => void;
};

export default function LogoUploader({
    value,
    onChange,
}: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [cropOpen, setCropOpen] = useState(false);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);


    const uploadLogo = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {

            alert("Only PNG, JPG and WEBP images are allowed.");

            return;

        }

        if (file.size > 5 * 1024 * 1024) {

            alert("Maximum image size is 5 MB.");

            return;

        }

        const img = new Image();

        img.src = URL.createObjectURL(file);

        img.onload = () => {

            if (img.width < 200 || img.height < 200) {

                alert(
                    "This logo is low resolution and may appear blurry."
                );

            }

            setSelectedImage(img.src);

            setCropOpen(true);

        };

    };

    return (
        <div className="space-y-3">

            <div className="flex justify-center">

                {value ? (
                    <img
                        src={value}
                        className="h-28 w-28 rounded-full object-cover border"
                    />
                ) : (
                    <div className="h-28 w-28 rounded-full border flex items-center justify-center bg-muted">
                        <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    </div>
                )}

            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={uploadLogo}
                className="hidden"
            />

            <Button
                type="button"
                disabled={uploading}
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
            >
                <Upload className="mr-2 h-4 w-4" />

                {uploading ? "Uploading..." : "Upload Logo"}

            </Button>

            
            <LogoCropper
                open={cropOpen}
                image={selectedImage}
                onClose={() => setCropOpen(false)}
                onSave={async (pixels) => {

                    if (!selectedImage) return;

                    setUploading(true);

                    try {

                        const blob = await cropImage(
                            selectedImage,
                            pixels
                        );

                        if (!blob) {
                            setUploading(false);
                            return;
                        }

                        const fileName =
                            `logo-${Date.now()}.png`;

                        const { error } =
                            await supabase.storage
                                .from("institution-logos")
                                .upload(
                                    fileName,
                                    blob,
                                    {
                                        upsert: true,
                                        contentType: "image/png",
                                    }
                                );

                        if (error) throw error;

                        const { data } =
                            supabase.storage
                                .from("institution-logos")
                                .getPublicUrl(fileName);

                        onChange(data.publicUrl);

                        if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                        }

                        setCropOpen(false);

                    } catch (error) {

                        console.error(error);

                        alert("Logo upload failed.");

                    } finally {

                        setUploading(false);

                    }

                }}
            />

        </div>
    );
}