import { cn as require_jsx_runtime, gt as nodeOptions, hn as __toESM, mn as require_react, ut as hasValidPrice } from "./index.js";
// src/features/shop/shopUtilities.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var hasPrice = hasValidPrice;
var initials = (name) => String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
function matches(node, needle) {
	if (!needle) return true;
	if (String(node?.name || "").toLowerCase().includes(needle) || String(node?.key || "").toLowerCase().includes(needle) || String(node?.description || "").toLowerCase().includes(needle)) return true;
	return nodeOptions(node).some((option) => matches(option, needle));
}
// src/features/shop/Tile.jsx
var import_jsx_runtime = require_jsx_runtime();
var imageUrl = (value) => {
	if (typeof value !== "string" || !value.trim()) return "";
	if (/^(https?:\/\/|\/|data:image\/)/i.test(value)) return value;
	return "";
};
function Tile({ p, size = "md" }) {
	const large = size === "lg", [failed, setFailed] = (0, import_react.useState)(""), src = imageUrl(p?.image);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-raise text-mute ${large ? "size-16" : "size-12"}`,
		children: src && src !== failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			loading: "lazy",
			className: "size-full object-cover",
			onError: () => setFailed(src)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `font-extrabold tracking-tight ${large ? "text-xl" : "text-sm"}`,
			children: initials(p?.name || p?.key) || "?"
		})
	});
}
export { hasPrice as n, matches as r, Tile as t };
