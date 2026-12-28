import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useEffect } from "react";
import Cropper from "react-easy-crop";
import cropImage from "@/lib/cropImage";


import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type Props = {
    open: boolean;
    image: string | null;
    onClose: () => void;

    onSave: (
        croppedAreaPixels: any,
        zoom: number,
        crop: { x: number; y: number }
    ) => void;
};

export default function LogoCropper({
    open,
    image,
    onClose,
    onSave,
}: Props) {

    const [crop, setCrop] = useState({
        x: 0,
        y: 0,
    });

    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
    const [preview, setPreview] = useState<string | null>(null);
    useEffect(() => {

        async function updatePreview() {

            if (!image || !croppedAreaPixels) return;

            const blob = await cropImage(
                image,
                croppedAreaPixels
            );

            if (!blob) return;

            const url = URL.createObjectURL(blob);

            setPreview(url);

        }

        updatePreview();

    }, [image, croppedAreaPixels]);
    const previewStyle = useMemo(() => {
        return {
            transform: `
            translate(${crop.x}px, ${crop.y}px)
            scale(${zoom})
        `,
            transformOrigin: "center center",
        };
    }, [crop, zoom]);

    return (
        <Dialog
            open={open}
            onOpenChange={onClose}
        >
            <DialogContent className="max-w-3xl">

                <DialogHeader>

                    <DialogTitle>

                        Crop University Logo

                    </DialogTitle>

                </DialogHeader>

                <div className="grid grid-cols-2 gap-6">

                    {/* Crop Area */}

                    <div className="relative h-[420px] rounded-lg bg-black">

                        {image && (

                            <Cropper

                                image={image}

                                crop={crop}

                                zoom={zoom}

                                aspect={1}

                                cropShape="round"

                                showGrid={false}

                                onCropChange={setCrop}

                                onZoomChange={setZoom}

                                onCropComplete={(_, croppedPixels) => {
                                    setCroppedAreaPixels(croppedPixels);
                                }}

                            />

                        )}

                    </div>

                    {/* Live Preview */}

                    <div className="flex flex-col items-center gap-6">

                        <div className="text-sm font-semibold">
                            Live Preview
                        </div>

                        <div className="h-40 w-40 rounded-full border-4 border-primary overflow-hidden shadow-lg">

                            {preview && (

                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="h-full w-full object-cover"
                                />

                            )}
                        </div>

                        <div className="w-full">

                            <div className="mb-2 flex justify-between text-sm">

                                <span>Zoom</span>

                                <span>{zoom.toFixed(1)}x</span>

                            </div>

                            <Slider
                                value={[zoom]}
                                min={1}
                                max={3}
                                step={0.1}
                                onValueChange={(value) =>
                                    setZoom(value[0])
                                }
                            />

                        </div>

                    </div>
                    <div className="mt-6 flex justify-end gap-3">

                        <Button
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>

                        <Button
                            onClick={() => {

                                onSave(
                                    croppedAreaPixels,
                                    zoom,
                                    crop
                                );

                            }}
                        >
                            Save Logo
                        </Button>
                    </div>

                </div>

            </DialogContent>

        </Dialog>
    );
}