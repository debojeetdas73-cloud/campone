//#region node_modules/.nitro/vite/services/ssr/assets/club-links-CBmpvQrE.js
var reviewStatusPriority = {
	approved: 0,
	pending: 1,
	blocked: 2
};
function normalizeClubLinkUrl(value) {
	try {
		const url = new URL(value.trim());
		url.hash = "";
		const path = url.pathname.replace(/\/+$/, "");
		return `${url.protocol.toLowerCase()}//${url.host.toLowerCase()}${path}${url.search}`;
	} catch {
		return value.trim().replace(/\/+$/, "").toLowerCase();
	}
}
function dedupeClubLinks(links) {
	const uniqueLinks = /* @__PURE__ */ new Map();
	for (const link of links) {
		const key = normalizeClubLinkUrl(link.url);
		const existing = uniqueLinks.get(key);
		const newPriority = reviewStatusPriority[link.review_status ?? ""] ?? 3;
		const existingPriority = reviewStatusPriority[existing?.review_status ?? ""] ?? 3;
		if (!existing || newPriority < existingPriority) uniqueLinks.set(key, link);
	}
	return [...uniqueLinks.values()];
}
//#endregion
export { normalizeClubLinkUrl as n, dedupeClubLinks as t };
