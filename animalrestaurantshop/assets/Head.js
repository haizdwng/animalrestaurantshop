import { Cn as require_jsx_runtime } from "./index.js";
// src/features/administration/Head.jsx
var import_jsx_runtime = require_jsx_runtime();
function Head({ title, sub, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex min-w-0 flex-wrap items-start justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-[1_1_12rem] space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "ui-heading wrap-break-word",
				children: title
			}), sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "ui-description wrap-break-word",
				children: sub
			})]
		}), children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-w-0 flex-wrap items-center gap-2",
			children
		})]
	});
}
export { Head as t };
