import { nn as toast, xn as createReactComponent } from "./index.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconCopy = /* @__PURE__ */ createReactComponent("outline", "copy", "Copy", [["path", {
	"d": "M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666",
	"key": "svg-0"
}], ["path", {
	"d": "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1",
	"key": "svg-1"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconLock = /* @__PURE__ */ createReactComponent("outline", "lock", "Lock", [
	["path", {
		"d": "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6",
		"key": "svg-0"
	}],
	["path", {
		"d": "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0",
		"key": "svg-1"
	}],
	["path", {
		"d": "M8 11v-4a4 4 0 1 1 8 0v4",
		"key": "svg-2"
	}]
]);
// src/shared/library/clipboard.js
async function copyText(text, message = "Đã sao chép") {
	if (text == null || String(text).length === 0) return false;
	try {
		if (!navigator.clipboard?.writeText) throw new Error("Clipboard không khả dụng");
		await navigator.clipboard.writeText(String(text));
		toast(message, "info");
		return true;
	} catch {
		toast("Không thể sao chép tự động. Hãy chọn và sao chép nội dung thủ công.", "err");
		return false;
	}
}
export { IconLock as n, IconCopy as r, copyText as t };
