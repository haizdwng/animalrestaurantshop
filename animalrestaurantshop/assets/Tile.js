import { An as __toESM, Cn as require_jsx_runtime, Ut as Skeleton, kn as require_react, ln as API_BASE_URL, n as initials } from "./index.js";
// src/features/shop/Tile.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FAILED = /* @__PURE__ */ new Map();
var RETRY_AFTER = 3e5;
var CACHE_LIMIT = 512;
function imageUrl(value) {
	if (typeof value !== "string" || !value.trim()) return "";
	const name = value.trim();
	if (/^https?:\/\//i.test(name) || /^data:image\/(png|jpeg|webp|gif);base64,/i.test(name)) return name;
	return `${API_BASE_URL.replace(/\/api\/?$/, "")}/${name.replace(/^\/+/, "")}`;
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
export { Tile as t };
