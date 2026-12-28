globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-22T04:32:01.000Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/admin-old-d5-5UQFu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8896-/1FGXQAdvzAd88VRzDoJV7IDyOU\"",
		"mtime": "2026-11-07T20:01:06.443Z",
		"size": 34966,
		"path": "../public/assets/admin-old-d5-5UQFu.js"
	},
	"/assets/arrow-left-B8s9gjPe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-zf9jhExgeAXzbGgQZI4zLVEYW4M\"",
		"mtime": "2026-11-07T20:01:06.447Z",
		"size": 155,
		"path": "../public/assets/arrow-left-B8s9gjPe.js"
	},
	"/assets/app-shell-DhDiU2jx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"de01-ih6AjaLb6F2+Hsd7KW4cOr1nG7Q\"",
		"mtime": "2026-11-07T20:01:06.445Z",
		"size": 56833,
		"path": "../public/assets/app-shell-DhDiU2jx.js"
	},
	"/assets/apply-fHlJkwFS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d47-nvTgOOHfPG/5JH/I9f/5pBGT3H0\"",
		"mtime": "2026-11-07T20:01:06.446Z",
		"size": 32071,
		"path": "../public/assets/apply-fHlJkwFS.js"
	},
	"/assets/arrow-right-CIFuHtgI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-QwfqK8CWdls3zesPkTYXJ2/pn34\"",
		"mtime": "2026-11-07T20:01:06.448Z",
		"size": 155,
		"path": "../public/assets/arrow-right-CIFuHtgI.js"
	},
	"/assets/arrow-up-right-GIO5DbQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-A+b1nuiCXrfRJSiIsnDbOb827Zo\"",
		"mtime": "2026-11-07T20:01:06.450Z",
		"size": 157,
		"path": "../public/assets/arrow-up-right-GIO5DbQY.js"
	},
	"/assets/badge-B4gSTqYO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32a-rF75Y+IIjuuK2g+gTLd3iWlLf1I\"",
		"mtime": "2026-11-07T20:01:06.453Z",
		"size": 810,
		"path": "../public/assets/badge-B4gSTqYO.js"
	},
	"/assets/attendance-BZriMtU3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4954-gV23pHOxuKURM0pJ2B3tJbvgcq0\"",
		"mtime": "2026-11-07T20:01:06.451Z",
		"size": 18772,
		"path": "../public/assets/attendance-BZriMtU3.js"
	},
	"/assets/auth-Ktzzx0nX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af6-5MsWmFGnePaXnoJET8y4NvACbqQ\"",
		"mtime": "2026-11-07T20:01:06.452Z",
		"size": 10998,
		"path": "../public/assets/auth-Ktzzx0nX.js"
	},
	"/assets/admin-B5wcIKHr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40a0c-b2ijjcVjP6nQqZsMOlo6Wxp1xQo\"",
		"mtime": "2026-11-07T20:01:06.441Z",
		"size": 264716,
		"path": "../public/assets/admin-B5wcIKHr.js"
	},
	"/assets/books--TdOqBkr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27b7-CgNXNWLn+E/2WwrlGVvmxMztgPg\"",
		"mtime": "2026-11-07T20:01:06.455Z",
		"size": 10167,
		"path": "../public/assets/books--TdOqBkr.js"
	},
	"/assets/badge-check-11RwsNwV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"132-us4FvIdBcNiVRqypEOh9I4H8Wmg\"",
		"mtime": "2026-11-07T20:01:06.453Z",
		"size": 306,
		"path": "../public/assets/badge-check-11RwsNwV.js"
	},
	"/assets/building-2-0JXyY6hM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"175-8HUReYnreRviYk/RCE6mWlZ8rDU\"",
		"mtime": "2026-11-07T20:01:06.456Z",
		"size": 373,
		"path": "../public/assets/building-2-0JXyY6hM.js"
	},
	"/assets/business-hub-BVeQm4uw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b8-/xVvgn5Atflix4Z698Q/IPjyVSo\"",
		"mtime": "2026-11-07T20:01:06.458Z",
		"size": 952,
		"path": "../public/assets/business-hub-BVeQm4uw.js"
	},
	"/assets/card-R3WCHOtp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43f-XLORaWQfox/KZflYt1SZXbB3RDs\"",
		"mtime": "2026-11-07T20:01:06.461Z",
		"size": 1087,
		"path": "../public/assets/card-R3WCHOtp.js"
	},
	"/assets/chevron-right-BtFu0T-d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-4RrIhj48j2BNMohqCltG/HCDr3Q\"",
		"mtime": "2026-11-07T20:01:06.465Z",
		"size": 197,
		"path": "../public/assets/chevron-right-BtFu0T-d.js"
	},
	"/assets/chevrons-up-down-BVzCFanX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-gM6SY4fujR0aiRbIDzi6r6QzE+M\"",
		"mtime": "2026-11-07T20:01:06.466Z",
		"size": 164,
		"path": "../public/assets/chevrons-up-down-BVzCFanX.js"
	},
	"/assets/button-CKuSMkZC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7fc1-xbrEwCe7mynuyxaSzaXdI0K7Fjk\"",
		"mtime": "2026-11-07T20:01:06.458Z",
		"size": 32705,
		"path": "../public/assets/button-CKuSMkZC.js"
	},
	"/assets/circle-Ck-ihvkJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"78-utDOqUAlQh8iWYrQxaUYWd59ZVw\"",
		"mtime": "2026-11-07T20:01:06.467Z",
		"size": 120,
		"path": "../public/assets/circle-Ck-ihvkJ.js"
	},
	"/assets/cgpa-jHzBu8Of.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151e-Ul0/KMa9Um2KWYIjfA63qOgty1I\"",
		"mtime": "2026-11-07T20:01:06.463Z",
		"size": 5406,
		"path": "../public/assets/cgpa-jHzBu8Of.js"
	},
	"/assets/circle-check-DauEoHwz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-p0RBzDVeCyv909+eQZbCWtdnOnM\"",
		"mtime": "2026-11-07T20:01:06.467Z",
		"size": 168,
		"path": "../public/assets/circle-check-DauEoHwz.js"
	},
	"/assets/circle-x-BEvDQsqk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-aFFeRaUzUf9x9/YbOZsyiH+Kk1s\"",
		"mtime": "2026-11-07T20:01:06.471Z",
		"size": 197,
		"path": "../public/assets/circle-x-BEvDQsqk.js"
	},
	"/assets/business-hub-B0sf_coR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"372d-eHLUs03oaM3B+iu7wYSLVanq5vA\"",
		"mtime": "2026-11-07T20:01:06.457Z",
		"size": 14125,
		"path": "../public/assets/business-hub-B0sf_coR.js"
	},
	"/assets/clipboard-list-CoadAvl2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191-YMtG89mNpLL+xS0ewHp1psMvj/w\"",
		"mtime": "2026-11-07T20:01:06.473Z",
		"size": 401,
		"path": "../public/assets/clipboard-list-CoadAvl2.js"
	},
	"/assets/clock-3-CJCkW_o8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f-L0Sk2xELWuPo2I23n/YPt0t4TNY\"",
		"mtime": "2026-11-07T20:01:06.477Z",
		"size": 159,
		"path": "../public/assets/clock-3-CJCkW_o8.js"
	},
	"/assets/clock-DfH_0BFG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f-KPerVCWQvtEvQza76Yin+9gqnW4\"",
		"mtime": "2026-11-07T20:01:06.478Z",
		"size": 159,
		"path": "../public/assets/clock-DfH_0BFG.js"
	},
	"/assets/club-links-Bh42_27X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c4-i6E0Eve0SDEKUqSbPhajq2QCDl0\"",
		"mtime": "2026-11-07T20:01:06.479Z",
		"size": 452,
		"path": "../public/assets/club-links-Bh42_27X.js"
	},
	"/assets/club-verification-BoG7-Phz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"60bb-VUQlQDdfJZD8+tfjYWe6g0jDI4Q\"",
		"mtime": "2026-11-07T20:01:06.482Z",
		"size": 24763,
		"path": "../public/assets/club-verification-BoG7-Phz.js"
	},
	"/assets/clubs-BUowNcMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33da-xPblAzeawY4KzAxXPvlGARUT384\"",
		"mtime": "2026-11-07T20:01:06.487Z",
		"size": 13274,
		"path": "../public/assets/clubs-BUowNcMx.js"
	},
	"/assets/CollegeSearch-Bx55hIBJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c1-1B23HiaGI1Jwihsf1ltK/dQ+plw\"",
		"mtime": "2026-11-07T20:01:06.432Z",
		"size": 193,
		"path": "../public/assets/CollegeSearch-Bx55hIBJ.js"
	},
	"/assets/CollegeStats-Du63qbgY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c0-aWZQgCxhB9wJwkbukLSBRIGPCNc\"",
		"mtime": "2026-11-07T20:01:06.434Z",
		"size": 192,
		"path": "../public/assets/CollegeStats-Du63qbgY.js"
	},
	"/assets/dashboard-CwzHTrBr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41e3-xs8lQ2OWAtwxv3Y3EiXubSAQq1M\"",
		"mtime": "2026-11-07T20:01:06.499Z",
		"size": 16867,
		"path": "../public/assets/dashboard-CwzHTrBr.js"
	},
	"/assets/command-CJ5sx5b-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14545-5c5dlMVqNBAzXxFVu3LazWrCaqY\"",
		"mtime": "2026-11-07T20:01:06.489Z",
		"size": 83269,
		"path": "../public/assets/command-CJ5sx5b-.js"
	},
	"/assets/DeleteCollege-NGRfZ235.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c1-G6ok/kC5Sj5LvT2H9RWBSe3EDkY\"",
		"mtime": "2026-11-07T20:01:06.435Z",
		"size": 193,
		"path": "../public/assets/DeleteCollege-NGRfZ235.js"
	},
	"/assets/DeleteDepartment-C-1viGxJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7-f2kcDKefckxA9e5X7hLq9/IBrk8\"",
		"mtime": "2026-11-07T20:01:06.436Z",
		"size": 199,
		"path": "../public/assets/DeleteDepartment-C-1viGxJ.js"
	},
	"/assets/dist-DGNfmKi9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"566-ULhNL/DAiHzK5FuJeLfECmEURCg\"",
		"mtime": "2026-11-07T20:01:06.554Z",
		"size": 1382,
		"path": "../public/assets/dist-DGNfmKi9.js"
	},
	"/assets/dist-C8-w41uY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bb2-On6v+XIChEBnLlX7gwHrnUOgKVE\"",
		"mtime": "2026-11-07T20:01:06.552Z",
		"size": 7090,
		"path": "../public/assets/dist-C8-w41uY.js"
	},
	"/assets/documents-SY5K7BX8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"400e-J3Pr4et0TiGb4IMPIssqGaGVDRE\"",
		"mtime": "2026-11-07T20:01:06.557Z",
		"size": 16398,
		"path": "../public/assets/documents-SY5K7BX8.js"
	},
	"/assets/events-DMT488xO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40b7-3wnQnTQxwHruheXZ7X+8uKR/M9A\"",
		"mtime": "2026-11-07T20:01:06.613Z",
		"size": 16567,
		"path": "../public/assets/events-DMT488xO.js"
	},
	"/assets/downloads-R2Al1Rjf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c48-X7KYKemD/Ky0wkuLJZH03MVADBg\"",
		"mtime": "2026-11-07T20:01:06.589Z",
		"size": 3144,
		"path": "../public/assets/downloads-R2Al1Rjf.js"
	},
	"/assets/eye-CY9p33Uj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-+0pnG0fWuTTx+oFXpKpIakEmXNM\"",
		"mtime": "2026-11-07T20:01:06.702Z",
		"size": 246,
		"path": "../public/assets/eye-CY9p33Uj.js"
	},
	"/assets/folder-open-rS_LFKwf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a-UaNWVjr/VPQcXy8x68IffVxHYNI\"",
		"mtime": "2026-11-07T20:01:06.732Z",
		"size": 282,
		"path": "../public/assets/folder-open-rS_LFKwf.js"
	},
	"/assets/exam-routine-DxSI7rPX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54d3-RsWci4lkVw274IcP0mM66vQKP38\"",
		"mtime": "2026-11-07T20:01:06.637Z",
		"size": 21715,
		"path": "../public/assets/exam-routine-DxSI7rPX.js"
	},
	"/assets/graduation-cap-8enZ-0Df.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"142-Y7iUx8dc47uEbcwKLoGIUyKinP0\"",
		"mtime": "2026-11-07T20:01:06.734Z",
		"size": 322,
		"path": "../public/assets/graduation-cap-8enZ-0Df.js"
	},
	"/assets/flag-CWeZOi8N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-fc7hbjQ87Y6/bnUgOYabC9uHauM\"",
		"mtime": "2026-11-07T20:01:06.703Z",
		"size": 244,
		"path": "../public/assets/flag-CWeZOi8N.js"
	},
	"/assets/heart-BL_bC47F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-2xS8ryw/Xo7DyK217YOHHjv0Auc\"",
		"mtime": "2026-11-07T20:01:06.735Z",
		"size": 248,
		"path": "../public/assets/heart-BL_bC47F.js"
	},
	"/assets/image-plus-COmi-uwW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-WqKrjhr3KzDrfT4XpXpaC/31i8s\"",
		"mtime": "2026-11-07T20:01:06.750Z",
		"size": 353,
		"path": "../public/assets/image-plus-COmi-uwW.js"
	},
	"/assets/external-link-DYfRfxc5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-3cP86rCoSNnRwvVaoop4LTczBMo\"",
		"mtime": "2026-11-07T20:01:06.662Z",
		"size": 241,
		"path": "../public/assets/external-link-DYfRfxc5.js"
	},
	"/assets/image-D7hFxPCy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-JhgfLZMYDgY3LsQqyllRnqiebK0\"",
		"mtime": "2026-11-07T20:01:06.749Z",
		"size": 259,
		"path": "../public/assets/image-D7hFxPCy.js"
	},
	"/assets/image-uploader-C1t-ByYZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c03-1APv+yOC7Dmh9N+9WL/VIHPF0Ac\"",
		"mtime": "2026-11-07T20:01:06.759Z",
		"size": 3075,
		"path": "../public/assets/image-uploader-C1t-ByYZ.js"
	},
	"/assets/info-Bc4jc5dw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2-SRs/RW97th49bpJ8WL54FZ11gT0\"",
		"mtime": "2026-11-07T20:01:06.788Z",
		"size": 194,
		"path": "../public/assets/info-Bc4jc5dw.js"
	},
	"/assets/internships-B3LyQDcM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1932-qLZ0gZRoKojzy1+jq8pfPd7iS0s\"",
		"mtime": "2026-11-07T20:01:06.797Z",
		"size": 6450,
		"path": "../public/assets/internships-B3LyQDcM.js"
	},
	"/assets/input-FA2jeUED.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"289-At+JWzVZECITcYzVtnboDZNgvvk\"",
		"mtime": "2026-11-07T20:01:06.795Z",
		"size": 649,
		"path": "../public/assets/input-FA2jeUED.js"
	},
	"/assets/jsx-runtime-DGeXAQPT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ab-mgnSm9dUpwL2+z7tKxJ2MsN0fOM\"",
		"mtime": "2026-11-07T20:01:06.816Z",
		"size": 939,
		"path": "../public/assets/jsx-runtime-DGeXAQPT.js"
	},
	"/assets/label-BHqPYxIy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ce-hsff10hRR8g4cS96IoHqrysDysA\"",
		"mtime": "2026-11-07T20:01:06.817Z",
		"size": 718,
		"path": "../public/assets/label-BHqPYxIy.js"
	},
	"/assets/link-D2s1B4HX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1143-OH9cFQSQiBHKlBYg9uD+/67+zjc\"",
		"mtime": "2026-11-07T20:01:06.867Z",
		"size": 4419,
		"path": "../public/assets/link-D2s1B4HX.js"
	},
	"/assets/link-2-FMXGMvtb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-/hQaQVYCoIvJvtiMjYlM2+wN7P8\"",
		"mtime": "2026-11-07T20:01:06.846Z",
		"size": 232,
		"path": "../public/assets/link-2-FMXGMvtb.js"
	},
	"/assets/lost-found-D9fgq5pM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ac5-tDLSieE00HTYgiZoxu9ra8Xzxr4\"",
		"mtime": "2026-11-07T20:01:06.892Z",
		"size": 6853,
		"path": "../public/assets/lost-found-D9fgq5pM.js"
	},
	"/assets/lock-BXYl5poI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"240-2x0ohpD/Tvaz17xuZ/3dKGOKQYM\"",
		"mtime": "2026-11-07T20:01:06.890Z",
		"size": 576,
		"path": "../public/assets/lock-BXYl5poI.js"
	},
	"/assets/loader-circle-DzgIamw7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"86-RLVWSldaLglAVxqDjbH6FiFQpWE\"",
		"mtime": "2026-11-07T20:01:06.881Z",
		"size": 134,
		"path": "../public/assets/loader-circle-DzgIamw7.js"
	},
	"/assets/LogoUploader-CQcSQBsP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c4-S742ia7NkcWZv70XrTRN5H4zM3g\"",
		"mtime": "2026-11-07T20:01:06.437Z",
		"size": 196,
		"path": "../public/assets/LogoUploader-CQcSQBsP.js"
	},
	"/assets/Match--kn9edyd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be4b-7oX+QNnR2QSbNL+wPJmlElGpiXc\"",
		"mtime": "2026-11-07T20:01:06.438Z",
		"size": 48715,
		"path": "../public/assets/Match--kn9edyd.js"
	},
	"/assets/map-pin-DwhbhbRl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-N8z5Gc8oT4/S+RSrokl2EHJAEjs\"",
		"mtime": "2026-11-07T20:01:06.894Z",
		"size": 249,
		"path": "../public/assets/map-pin-DwhbhbRl.js"
	},
	"/assets/marketplace-DjEzFQjq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63e7-fv/I874+hx7HZllD0+47c6s0Xts\"",
		"mtime": "2026-11-07T20:01:06.908Z",
		"size": 25575,
		"path": "../public/assets/marketplace-DjEzFQjq.js"
	},
	"/assets/index-DcOA3SqU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e939-hhuCI2sw7TYJNIBjCKsbzm3mG1Y\"",
		"mtime": "2026-11-07T20:01:06.431Z",
		"size": 583993,
		"path": "../public/assets/index-DcOA3SqU.js"
	},
	"/assets/matchContext-DqMLv9w9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b3-4dZiKrNRHR6pbUrdGadzPdRTnpA\"",
		"mtime": "2026-11-07T20:01:06.917Z",
		"size": 179,
		"path": "../public/assets/matchContext-DqMLv9w9.js"
	},
	"/assets/my-applications-IUQ0ljjb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359b-4J6R4uKhe4NLQk+mvp79I0gCbkw\"",
		"mtime": "2026-11-07T20:01:06.922Z",
		"size": 13723,
		"path": "../public/assets/my-applications-IUQ0ljjb.js"
	},
	"/assets/message-circle-CK6yzvmt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-294HqpK74o7p7f3NJ5D/xDw3pf4\"",
		"mtime": "2026-11-07T20:01:06.919Z",
		"size": 231,
		"path": "../public/assets/message-circle-CK6yzvmt.js"
	},
	"/assets/notes-CazWmkDO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e3e-lhX7mMxA16ZIO4+1UUTLdkmOMqk\"",
		"mtime": "2026-11-07T20:01:06.945Z",
		"size": 20030,
		"path": "../public/assets/notes-CazWmkDO.js"
	},
	"/assets/notebook-pen-Aqu6GGH9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2-GPY4mbszzKYtoOLxaB19UhBsero\"",
		"mtime": "2026-11-07T20:01:06.923Z",
		"size": 466,
		"path": "../public/assets/notebook-pen-Aqu6GGH9.js"
	},
	"/assets/pencil-B9qAjv0M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a-UBdohxLUUjHYEihQtd+Bp+bk9Jg\"",
		"mtime": "2026-11-07T20:01:06.956Z",
		"size": 266,
		"path": "../public/assets/pencil-B9qAjv0M.js"
	},
	"/assets/notice-board-BRX9UHea.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"71d5-xDMjqQUTSR12EiZ23Dava+8+mTo\"",
		"mtime": "2026-11-07T20:01:06.948Z",
		"size": 29141,
		"path": "../public/assets/notice-board-BRX9UHea.js"
	},
	"/assets/plus-gOUyWBmj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f-u3NIabu57LJsKEUBserANF7njbE\"",
		"mtime": "2026-11-07T20:01:06.988Z",
		"size": 143,
		"path": "../public/assets/plus-gOUyWBmj.js"
	},
	"/assets/printer-CbXasiJH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"135-cHNwpMkvEoBo1sch2f2WEdF9guw\"",
		"mtime": "2026-11-07T20:01:06.989Z",
		"size": 309,
		"path": "../public/assets/printer-CbXasiJH.js"
	},
	"/assets/phone-dkhFK9XZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"138-rOwaOldnW9GnRhyzOLuoUGTmv9Q\"",
		"mtime": "2026-11-07T20:01:06.977Z",
		"size": 312,
		"path": "../public/assets/phone-dkhFK9XZ.js"
	},
	"/assets/profile-BUI6bCbq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2780-POebrNf2gKyPbuSPlSWwx+ipm3Y\"",
		"mtime": "2026-11-07T20:01:07.008Z",
		"size": 10112,
		"path": "../public/assets/profile-BUI6bCbq.js"
	},
	"/assets/pyq-B4ObNF4X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5069-yMTQj2aOBwldXaKyS6CQEW539ao\"",
		"mtime": "2026-11-07T20:01:07.038Z",
		"size": 20585,
		"path": "../public/assets/pyq-B4ObNF4X.js"
	},
	"/assets/react-dom-ClWDOb4b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dff-kzPwFvyq64P/967lanF1LdWpcNA\"",
		"mtime": "2026-11-07T20:01:07.048Z",
		"size": 3583,
		"path": "../public/assets/react-dom-ClWDOb4b.js"
	},
	"/assets/redirect-1Dss4sOM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"216-AhfiXwQqYdLrM+uQAOtPHfIddmI\"",
		"mtime": "2026-11-07T20:01:07.051Z",
		"size": 534,
		"path": "../public/assets/redirect-1Dss4sOM.js"
	},
	"/assets/route-DOSPiUYh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-u9Jm1gKEXCrYrAfxUhdFnRyBAYY\"",
		"mtime": "2026-11-07T20:01:07.052Z",
		"size": 141,
		"path": "../public/assets/route-DOSPiUYh.js"
	},
	"/assets/onboarding-BeRRPFn9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2504-tS7HmiRWB1YrDBDmSZ+SKkkNUJQ\"",
		"mtime": "2026-11-07T20:01:06.955Z",
		"size": 9476,
		"path": "../public/assets/onboarding-BeRRPFn9.js"
	},
	"/assets/search-_pNs3Eee.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-fY+v1p9Zb2zM68i3vsdrt9BK/xA\"",
		"mtime": "2026-11-07T20:01:07.077Z",
		"size": 164,
		"path": "../public/assets/search-_pNs3Eee.js"
	},
	"/assets/projects-BxB_37S_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2be0-1YB8AVEeYz+hbxjzIwSkD+D3KZ8\"",
		"mtime": "2026-11-07T20:01:07.025Z",
		"size": 11232,
		"path": "../public/assets/projects-BxB_37S_.js"
	},
	"/assets/routes-D0H1Pz-x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1780-LaExD4OUqZB+hC8aPejAbZLByD8\"",
		"mtime": "2026-11-07T20:01:07.076Z",
		"size": 6016,
		"path": "../public/assets/routes-D0H1Pz-x.js"
	},
	"/assets/select-9d6WOC15.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5695-WHN/OjPJKoUdSL2AcW5uKfiTPaA\"",
		"mtime": "2026-11-07T20:01:07.079Z",
		"size": 22165,
		"path": "../public/assets/select-9d6WOC15.js"
	},
	"/assets/seller-DoFU8ezs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6840-rUzNqTlvdsNFXWpzFthESIMy09s\"",
		"mtime": "2026-11-07T20:01:07.081Z",
		"size": 26688,
		"path": "../public/assets/seller-DoFU8ezs.js"
	},
	"/assets/shield-check-Bgvz3efm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"136-EIG1R4G8Qszq3DHkn0ALYrSaWwo\"",
		"mtime": "2026-11-07T20:01:07.082Z",
		"size": 310,
		"path": "../public/assets/shield-check-Bgvz3efm.js"
	},
	"/assets/shopping-bag-Cal_mY9I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a16-TD12KyCivrFA4IVPCxsXSQqesCQ\"",
		"mtime": "2026-11-07T20:01:07.095Z",
		"size": 2582,
		"path": "../public/assets/shopping-bag-Cal_mY9I.js"
	},
	"/assets/signed-image-jvqSdxUr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ce-FkjIgr6qxJVju0146VJTKzggU94\"",
		"mtime": "2026-11-07T20:01:07.097Z",
		"size": 718,
		"path": "../public/assets/signed-image-jvqSdxUr.js"
	},
	"/assets/searchable-select-BBCT4_Tq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"601-EqXJZ271ttxLvu0+nuWT+Ba+tJ8\"",
		"mtime": "2026-11-07T20:01:07.078Z",
		"size": 1537,
		"path": "../public/assets/searchable-select-BBCT4_Tq.js"
	},
	"/assets/styles-COkjCwPv.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28b12-ZfiZMtW7zLcYfnb01qKeX48wecM\"",
		"mtime": "2026-11-07T20:01:07.227Z",
		"size": 166674,
		"path": "../public/assets/styles-COkjCwPv.css"
	},
	"/assets/sun-CL-rFtZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce-26vlBklgoXlfL6E5zl+IAXRKuxo\"",
		"mtime": "2026-11-07T20:01:07.130Z",
		"size": 462,
		"path": "../public/assets/sun-CL-rFtZb.js"
	},
	"/assets/tabs-G23D2Grk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc1-9F8tzyMRP+qzxWThcqNKOBtrjUM\"",
		"mtime": "2026-11-07T20:01:07.131Z",
		"size": 7361,
		"path": "../public/assets/tabs-G23D2Grk.js"
	},
	"/assets/tag-N2_fheHm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-+iqn5wIk46R8SHtSlQGiN2wB6m0\"",
		"mtime": "2026-11-07T20:01:07.133Z",
		"size": 316,
		"path": "../public/assets/tag-N2_fheHm.js"
	},
	"/assets/triangle-alert-HI6R4Fxv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"205-V3g7L9fN9+ieRUyBfqfNiSjV0hg\"",
		"mtime": "2026-11-07T20:01:07.148Z",
		"size": 517,
		"path": "../public/assets/triangle-alert-HI6R4Fxv.js"
	},
	"/assets/textarea-DrbN-0ZO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"223-BqsH/m22wlIqFVdf6v0UzmcwmeE\"",
		"mtime": "2026-11-07T20:01:07.134Z",
		"size": 547,
		"path": "../public/assets/textarea-DrbN-0ZO.js"
	},
	"/assets/Universities-i9YFBBgA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c4-PGTpi54taFaodwvihW39t8y+32Y\"",
		"mtime": "2026-11-07T20:01:06.439Z",
		"size": 196,
		"path": "../public/assets/Universities-i9YFBBgA.js"
	},
	"/assets/upload-1jVvnGLa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc-hrmL7v5ptb+ShgzxArDYAkKmQK8\"",
		"mtime": "2026-11-07T20:01:07.164Z",
		"size": 220,
		"path": "../public/assets/upload-1jVvnGLa.js"
	},
	"/assets/university-links-D8UjJGVv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29e7-mRKTbGO29PkvxJlN7If669Iik5E\"",
		"mtime": "2026-11-07T20:01:07.163Z",
		"size": 10727,
		"path": "../public/assets/university-links-D8UjJGVv.js"
	},
	"/assets/users-round-C4e24AGH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"85f-msHjii6jgaVojHtb0CQ7pYPGpdc\"",
		"mtime": "2026-11-07T20:01:07.214Z",
		"size": 2143,
		"path": "../public/assets/users-round-C4e24AGH.js"
	},
	"/assets/useRouter-Cfzt9-WT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dbf-5tVqBNwmmENXy3p+cZcxAWvSXSU\"",
		"mtime": "2026-11-07T20:01:07.165Z",
		"size": 7615,
		"path": "../public/assets/useRouter-Cfzt9-WT.js"
	},
	"/assets/user-round-p7z2CHAh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"509-m8lkFrCdh4xewJGAcU0ZMLEx0vc\"",
		"mtime": "2026-11-07T20:01:07.177Z",
		"size": 1289,
		"path": "../public/assets/user-round-p7z2CHAh.js"
	},
	"/assets/useStore-CWDjXRuY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab8-zPHaJz7BzIXae0XwzKj9+K4e4bc\"",
		"mtime": "2026-11-07T20:01:07.176Z",
		"size": 19128,
		"path": "../public/assets/useStore-CWDjXRuY.js"
	},
	"/assets/_clubId-9Poy92bV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41e1-yz14TUKqYZoGtvL0+glSWw0UfgE\"",
		"mtime": "2026-11-07T20:01:06.440Z",
		"size": 16865,
		"path": "../public/assets/_clubId-9Poy92bV.js"
	},
	"/assets/_slug-DWasrT68.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336c-GnU0B6+aHqm7e6rxT+6l+Sw7wew\"",
		"mtime": "2026-11-07T20:01:06.440Z",
		"size": 13164,
		"path": "../public/assets/_slug-DWasrT68.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_WwukMq = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_WwukMq
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
