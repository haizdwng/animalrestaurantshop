import { An as __toESM, Cn as require_jsx_runtime, Jt as pageBounds, kn as require_react, qt as Pager, xn as createReactComponent } from "./index.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPencil = /* @__PURE__ */ createReactComponent("outline", "pencil", "Pencil", [["path", {
	"d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4",
	"key": "svg-0"
}], ["path", {
	"d": "M13.5 6.5l4 4",
	"key": "svg-1"
}]]);
// src/shared/hooks/usePaginatedData.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function usePaginatedData(list, resetKey) {
	const [state, setState] = (0, import_react.useState)({
		key: resetKey,
		page: 1
	});
	const data = Array.isArray(list) ? list : [];
	const { page, pages, start, end, total } = pageBounds(data.length, 10, Object.is(state.key, resetKey) ? state.page : 1);
	if (!Object.is(state.key, resetKey) || state.page !== page) setState({
		key: resetKey,
		page
	});
	return {
		rows: data.slice(start, end),
		pager: total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
			page,
			pages,
			size: 10,
			total,
			onPage: (next) => setState({
				key: resetKey,
				page: pageBounds(total, 10, next).page
			})
		}),
		page,
		pages,
		total
	};
}
export { IconPencil as n, usePaginatedData as t };
