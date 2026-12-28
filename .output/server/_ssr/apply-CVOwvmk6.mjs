import { t as supabase } from "./client-DqONn0G3.mjs";
import { A as redirect, m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as stringType, r as objectType, t as coerce } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-CVOwvmk6.js
var $$splitComponentImporter = () => import("./apply-C6RmCr-0.mjs");
var Route = createFileRoute("/clubs/apply")({
	ssr: false,
	validateSearch: objectType({
		submission: stringType().uuid().optional(),
		edit: coerce.boolean().optional()
	}).refine((search) => !search.edit || !!search.submission, { message: "A club application is required to edit a listing." }),
	beforeLoad: async () => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({ to: "/auth" });
	},
	head: () => ({ meta: [{ title: "List your club — CampOne" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
