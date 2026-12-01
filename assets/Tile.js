import { $t as API_BASE_URL, Ft as Skeleton, _n as __toESM, gn as require_react, gt as nodeOptions, un as require_jsx_runtime, ut as hasValidPrice } from "./index.js";
// src/features/shop/shopUtilities.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var hasPrice = hasValidPrice;
var initials = (name) => String(name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => Array.from(word)[0]).join("").toUpperCase();
function searchText(value) {
	return String(value ?? "").normalize("NFD").replace(/\p{M}/gu, "").replace(/[đĐ]/g, "d").toLowerCase().trim();
}
function matches(node, needle) {
	const query = searchText(needle);
	if (!query) return true;
	if ([
		node?.name,
		node?.key,
		node?.description
	].some((value) => searchText(value).includes(query))) return true;
	return nodeOptions(node).some((option) => matches(option, query));
}
// src/features/shop/Tile.jsx
var import_jsx_runtime = require_jsx_runtime();
var FAILED = /* @__PURE__ */ new Map();
var RETRY_AFTER = 3e5;
var CACHE_LIMIT = 512;
function imageUrl(value) {
	if (typeof value !== "string" || !value.trim()) return "";
	const name = value.trim();
	if (/^https?:\/\//i.test(name) || /^data:image\/(png|jpeg|webp|gif);base64,/i.test(name)) return name;
	if (name.startsWith("/") && !name.startsWith("//")) return name;
	if (/[:?#\\]/.test(name)) return "";
	const parts = name.split("/");
	if (parts.some((part) => !part || part === "." || part === "..")) return "";
	return `${API_BASE_URL.replace(/\/+$/, "")}/images/${parts.map(encodeURIComponent).join("/")}`;
}
function rememberFailure(src) {
	FAILED.delete(src);
	FAILED.set(src, Date.now() + RETRY_AFTER);
	if (FAILED.size > CACHE_LIMIT) FAILED.delete(FAILED.keys().next().value);
}
function TileImage({ src, label }) {
	const [status, setStatus] = (0, import_react.useState)(() => src && (FAILED.get(src) || 0) <= Date.now() ? "loading" : "error");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "absolute inset-0 rounded-none" }),
		status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "max-w-full truncate px-1 font-extrabold tracking-tight",
			children: label
		}),
		status !== "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			loading: "lazy",
			decoding: "async",
			draggable: false,
			className: `absolute inset-0 size-full object-contain p-0.5 ${status === "loading" ? "opacity-0" : "opacity-100"}`,
			onLoad: () => {
				FAILED.delete(src);
				setStatus("ready");
			},
			onError: () => {
				rememberFailure(src);
				setStatus("error");
			}
		})
	] });
}
function Tile({ p, size = "md" }) {
	const src = imageUrl(p?.image);
	const label = initials(p?.name || p?.key) || "?";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-raise text-mute ${size === "lg" ? "size-16 text-xl" : "size-12 text-sm"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TileImage, {
			src,
			label
		}, src)
	});
}
export { searchText as i, hasPrice as n, matches as r, Tile as t };
