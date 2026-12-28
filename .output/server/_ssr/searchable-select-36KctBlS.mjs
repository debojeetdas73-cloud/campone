import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as cn, t as Button } from "./button-PwNqyxv_.mjs";
import { Pt as ChevronsUpDown, zt as Check } from "../_libs/lucide-react.mjs";
import { _ as PopoverTrigger, a as CommandInput, g as PopoverContent, h as Popover, i as CommandGroup, o as CommandItem, r as CommandEmpty, s as CommandList, t as Command$1 } from "./command-aCykkyjh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/searchable-select-36KctBlS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SearchableSelect({ options, value, onChange, placeholder = "Choose…", searchPlaceholder = "Search…", disabled, className }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const current = options.find((o) => o.value === value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				role: "combobox",
				disabled,
				className: cn("w-full justify-between font-normal", !current && "text-muted-foreground", className),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: current?.label ?? placeholder
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
			className: "p-0 w-[--radix-popover-trigger-width] min-w-[240px]",
			align: "start",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: searchPlaceholder }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No matches." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
				value: `${o.label} ${o.hint ?? ""}`,
				onSelect: () => {
					onChange(o.value);
					setOpen(false);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: cn("mr-2 h-4 w-4", value === o.value ? "opacity-100" : "opacity-0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: o.label }), o.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: o.hint
					})]
				})]
			}, o.value)) })] })] })
		})]
	});
}
//#endregion
export { SearchableSelect as t };
