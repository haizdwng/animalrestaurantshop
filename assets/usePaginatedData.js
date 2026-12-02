import { Vt as Pager, fn as require_jsx_runtime, un as createReactComponent, vn as require_react, yn as __toESM } from "./index.js";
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
	const total = list?.length || 0;
	const pages = Math.max(1, Math.ceil(total / 10));
	const page = state.key === resetKey ? Math.min(state.page, pages) : 1;
	if (state.key !== resetKey || state.page !== page) setState({
		key: resetKey,
		page
	});
	return {
		rows: list?.slice((page - 1) * 10, page * 10) ?? [],
		pager: total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
			page,
			pages,
			size: 10,
			total,
			onPage: (next) => setState({
				key: resetKey,
				page: Math.max(1, Math.min(next, pages))
			})
		})
	};
}
export { IconPencil as n, usePaginatedData as t };
