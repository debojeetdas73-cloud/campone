import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { $ as Image } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signed-image-C7rpKRh5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignedImage({ bucket, path, className }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		if (!path) {
			setUrl(null);
			return;
		}
		supabase.storage.from(bucket).createSignedUrl(path, 3600).then(({ data }) => {
			if (!cancelled) setUrl(data?.signedUrl ?? null);
		});
		return () => {
			cancelled = true;
		};
	}, [bucket, path]);
	if (!path) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `bg-secondary flex items-center justify-center text-muted-foreground ${className ?? ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-6 w-6" })
	});
	if (!url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-secondary animate-pulse ${className ?? ""}` });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		className,
		alt: ""
	});
}
//#endregion
export { SignedImage as t };
