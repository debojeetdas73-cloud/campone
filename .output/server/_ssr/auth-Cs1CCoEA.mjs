import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as enumType, r as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-Cs1CCoEA.js
var $$splitComponentImporter = () => import("./auth-CqLoaJsm.mjs");
var search = objectType({ mode: enumType(["signin", "signup"]).optional() });
var Route = createFileRoute("/auth")({
	head: () => ({ meta: [{ title: "Sign in — CampOne" }, {
		name: "description",
		content: "Sign in or create your CampOne account."
	}] }),
	validateSearch: search,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
