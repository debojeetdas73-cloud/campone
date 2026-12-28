import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { W as LoaderCircle, et as ImagePlus, t as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/image-uploader-R7Qy9Tci.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function resizeImage(file, maxDim = 1600, quality = .85) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
	const w = Math.round(bitmap.width * scale);
	const h = Math.round(bitmap.height * scale);
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Canvas not supported");
	ctx.drawImage(bitmap, 0, 0, w, h);
	return await new Promise((resolve, reject) => {
		canvas.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("resize failed")), "image/jpeg", quality);
	});
}
async function uploadImage(bucket, userId, file) {
	const blob = await resizeImage(file);
	const path = `${userId}/${crypto.randomUUID()}.jpg`;
	const { error } = await supabase.storage.from(bucket).upload(path, blob, {
		contentType: "image/jpeg",
		upsert: false
	});
	if (error) throw error;
	return path;
}
function ImageUploader({ bucket, userId, value, onChange, max = 4 }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	const inputRef = (0, import_react.useRef)(null);
	const [previews, setPreviews] = (0, import_react.useState)({});
	async function ensurePreview(path) {
		if (previews[path]) return;
		const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 3600);
		if (data?.signedUrl) setPreviews((p) => ({
			...p,
			[path]: data.signedUrl
		}));
	}
	value.forEach((p) => ensurePreview(p));
	async function handleFiles(files) {
		if (!files || !files.length) return;
		setBusy(true);
		try {
			const remaining = max - value.length;
			const arr = Array.from(files).slice(0, remaining);
			const paths = [];
			for (const f of arr) {
				const p = await uploadImage(bucket, userId, f);
				paths.push(p);
			}
			onChange([...value, ...paths]);
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
			if (inputRef.current) inputRef.current.value = "";
		}
	}
	async function remove(path) {
		await supabase.storage.from(bucket).remove([path]);
		onChange(value.filter((p) => p !== path));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-4 gap-2",
		children: [value.map((path) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-square rounded-lg overflow-hidden bg-muted border border-border group",
			children: [previews[path] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: previews[path],
				alt: "upload",
				className: "w-full h-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full h-full flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-muted-foreground" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => remove(path),
				className: "absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
			})]
		}, path)), value.length < max && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => inputRef.current?.click(),
			disabled: busy,
			className: "aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-xs text-muted-foreground hover:border-primary hover:text-primary transition",
			children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4 mb-1" }), "Add"] })
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		ref: inputRef,
		type: "file",
		accept: "image/*",
		multiple: true,
		onChange: (e) => handleFiles(e.target.files),
		className: "hidden"
	})] });
}
function SignedImage({ bucket, path, className }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	if (!url && path) supabase.storage.from(bucket).createSignedUrl(path, 3600).then(({ data }) => {
		if (data?.signedUrl) setUrl(data.signedUrl);
	});
	return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "",
		className
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: className + " bg-muted animate-pulse" });
}
//#endregion
export { SignedImage as n, ImageUploader as t };
