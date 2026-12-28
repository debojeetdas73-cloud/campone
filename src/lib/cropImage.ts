export default async function cropImage(
    imageSrc: string,
    pixelCrop: any
) {

    const image = await createImage(imageSrc);

    const canvas = document.createElement("canvas");

    const ctx = canvas.getContext("2d");

    if (!ctx) return null;

    canvas.width = 512;
    canvas.height = 512;

    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        512,
        512
    );

    return new Promise<Blob | null>((resolve) => {

        canvas.toBlob(

            (blob) => {

                resolve(blob);

            },

            "image/png",

            1

        );

    });

}

function createImage(url: string) {

    return new Promise<HTMLImageElement>((resolve) => {

        const image = new Image();

        image.crossOrigin = "anonymous";

        image.src = url;

        image.onload = () => resolve(image);

    });

}