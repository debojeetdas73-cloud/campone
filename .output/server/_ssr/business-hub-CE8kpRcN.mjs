import { t as supabase } from "./client-DqONn0G3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/business-hub-CE8kpRcN.js
var businessDb = supabase;
var BUSINESS_CATALOGUE_BUCKET = "business-catalogue";
var BUSINESS_VERIFICATION_BUCKET = "business-verification-private";
var imageTypes = {
	"image/jpeg": "jpg",
	"image/png": "png",
	"image/webp": "webp"
};
({ ...imageTypes });
function formatRupees(amountMinor) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format((Number(amountMinor) || 0) / 100);
}
function publicBusinessImage(path) {
	if (!path) return null;
	return businessDb.storage.from(BUSINESS_CATALOGUE_BUCKET).getPublicUrl(path).data.publicUrl;
}
async function uploadBusinessImage(file, userId, businessId) {
	const extension = imageTypes[file.type];
	if (!extension) throw new Error("Choose a JPG, PNG, or WebP image.");
	if (file.size > 5242880) throw new Error("Images must be 5 MB or smaller.");
	const path = `${userId}/${businessId}/${crypto.randomUUID()}.${extension}`;
	const { error } = await businessDb.storage.from(BUSINESS_CATALOGUE_BUCKET).upload(path, file, {
		cacheControl: "3600",
		contentType: file.type,
		upsert: false
	});
	if (error) throw new Error(error.message);
	return path;
}
function errorMessage(error, fallback = "Something went wrong. Please try again.") {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") return error.message;
	return fallback;
}
//#endregion
export { publicBusinessImage as a, formatRupees as i, businessDb as n, uploadBusinessImage as o, errorMessage as r, BUSINESS_VERIFICATION_BUCKET as t };
