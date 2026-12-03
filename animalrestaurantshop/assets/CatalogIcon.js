import { hn as require_jsx_runtime, pn as createReactComponent } from "./index.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconBox = /* @__PURE__ */ createReactComponent("outline", "box", "Box", [
	["path", {
		"d": "M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5",
		"key": "svg-0"
	}],
	["path", {
		"d": "M12 12l8 -4.5",
		"key": "svg-1"
	}],
	["path", {
		"d": "M12 12l0 9",
		"key": "svg-2"
	}],
	["path", {
		"d": "M12 12l-8 -4.5",
		"key": "svg-3"
	}]
]);
// src/shared/components/ui/CatalogIcon.jsx
var import_jsx_runtime = require_jsx_runtime();
function CatalogIcon({ svg, size = 16, className = "" }) {
	if (typeof svg !== "string" || !svg.trim().startsWith("<svg") || svg.length > 32768) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBox, {
		size,
		className
	});
	const url = `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27")}")`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: `inline-block shrink-0 bg-current ${className}`,
		style: {
			width: size,
			height: size,
			maskImage: url,
			maskSize: "contain",
			maskPosition: "center",
			maskRepeat: "no-repeat",
			WebkitMaskImage: url,
			WebkitMaskSize: "contain",
			WebkitMaskPosition: "center",
			WebkitMaskRepeat: "no-repeat"
		}
	});
}
export { CatalogIcon as t };
