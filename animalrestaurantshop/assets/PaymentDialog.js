import { Ht as Spinner, I as getTransaction, Nt as Coin, P as cancelTransaction, Qt as toastError, Sn as __toESM, Yt as Dialog, Zt as toast, a as formatNumber, an as IconX, cn as IconInfoCircle, en as Button, hn as require_jsx_runtime, mn as Badge, nn as getPendingRequestCount, pn as createReactComponent, s as formatVietnameseDong, sn as IconRefresh, un as IconCircleCheck, xn as require_react } from "./index.js";
import { r as IconCopy, t as copyText } from "./clipboard.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconBan = /* @__PURE__ */ createReactComponent("outline", "ban", "Ban", [["path", {
	"d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
	"key": "svg-0"
}], ["path", {
	"d": "M5.7 5.7l12.6 12.6",
	"key": "svg-1"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconClock = /* @__PURE__ */ createReactComponent("outline", "clock", "Clock", [["path", {
	"d": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
	"key": "svg-0"
}], ["path", {
	"d": "M12 7v5l3 3",
	"key": "svg-1"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconHourglassEmpty = /* @__PURE__ */ createReactComponent("outline", "hourglass-empty", "HourglassEmpty", [["path", {
	"d": "M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1",
	"key": "svg-0"
}], ["path", {
	"d": "M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1",
	"key": "svg-1"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconQrcode = /* @__PURE__ */ createReactComponent("outline", "qrcode", "Qrcode", [
	["path", {
		"d": "M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
		"key": "svg-0"
	}],
	["path", {
		"d": "M7 17l0 .01",
		"key": "svg-1"
	}],
	["path", {
		"d": "M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
		"key": "svg-2"
	}],
	["path", {
		"d": "M7 7l0 .01",
		"key": "svg-3"
	}],
	["path", {
		"d": "M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
		"key": "svg-4"
	}],
	["path", {
		"d": "M17 7l0 .01",
		"key": "svg-5"
	}],
	["path", {
		"d": "M14 14l3 0",
		"key": "svg-6"
	}],
	["path", {
		"d": "M20 14l0 .01",
		"key": "svg-7"
	}],
	["path", {
		"d": "M14 14l0 3",
		"key": "svg-8"
	}],
	["path", {
		"d": "M14 20l3 0",
		"key": "svg-9"
	}],
	["path", {
		"d": "M17 17l3 0",
		"key": "svg-10"
	}],
	["path", {
		"d": "M20 17l0 3",
		"key": "svg-11"
	}]
]);
// src/shared/components/payment/StatusBadge.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STATUS = {
	pending: {
		label: "Chờ thanh toán",
		tone: "warning",
		Icon: IconClock
	},
	success: {
		label: "Thành công",
		tone: "success",
		Icon: IconCircleCheck
	},
	cancelled: {
		label: "Đã hủy",
		tone: "neutral",
		Icon: IconBan
	},
	expired: {
		label: "Hết hạn",
		tone: "neutral",
		Icon: IconHourglassEmpty
	}
};
function StatusBadge({ status }) {
	const { Icon, tone, label } = STATUS[status] || {
		Icon: IconInfoCircle,
		tone: "neutral",
		label: "Không rõ trạng thái"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		Icon,
		tone,
		children: label
	});
}
// src/shared/components/payment/paymentState.js
function remainingMs(expiredAt, now = Date.now()) {
	if (!expiredAt) return null;
	const end = new Date(expiredAt).getTime();
	return Number.isFinite(end) ? Math.max(0, end - now) : null;
}
function formatCountdown(ms) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) return null;
	const seconds = Math.ceil(ms / 1e3);
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
function mergeTransaction(previous, response) {
	const transaction = response?.transaction;
	if (!transaction || transaction.code !== previous.code || typeof transaction.status !== "string") throw new Error("Phản hồi không đúng giao dịch đang mở");
	return {
		...previous,
		...transaction,
		status: transaction.status,
		coin: previous.coin ?? transaction.coin
	};
}
// src/shared/components/payment/PaymentDialog.jsx
var POLL = 6e3;
function Amount({ tx }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] text-mute",
			children: tx.coin ? "Mua" : "Số tiền"
		}), tx.coin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 flex items-center gap-2 text-xl font-extrabold tabular-nums text-coin",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 22 }),
				" ",
				formatNumber(tx.coin)
			]
		}), tx.amount != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs tabular-nums text-mute",
			children: formatVietnameseDong(tx.amount)
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xl font-extrabold tabular-nums",
			children: formatVietnameseDong(tx.amount)
		})]
	});
}
function QrCode({ tx }) {
	const [failed, setFailed] = (0, import_react.useState)("");
	if (tx.status !== "pending") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative mx-auto aspect-square w-full max-w-[min(100%,40dvh,320px)] overflow-hidden rounded-2xl bg-white p-3",
		children: tx.qr && failed !== tx.qr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: tx.qr,
			alt: `Mã QR giao dịch ${tx.code}`,
			className: "size-full object-contain",
			onError: () => setFailed(tx.qr)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid size-full place-content-center gap-2 text-center text-xs text-black/70",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconQrcode, {
				size: 36,
				className: "mx-auto"
			}), "Không tải được mã QR"]
		})
	});
}
function PaymentContent({ tx, onClose, onChange, onPaid }) {
	const [busy, setBusy] = (0, import_react.useState)("");
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [confirmCancel, setConfirmCancel] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(Date.now);
	const [error, setError] = (0, import_react.useState)("");
	const live = (0, import_react.useRef)({
		tx,
		onClose,
		onChange,
		onPaid
	});
	live.current = {
		tx,
		onClose,
		onChange,
		onPaid
	};
	const active = (0, import_react.useRef)(true);
	const locked = (0, import_react.useRef)(false);
	const paid = (0, import_react.useRef)(false);
	const pending = tx.status === "pending";
	const left = remainingMs(tx.expiredAt, now);
	const apply = (response, manual) => {
		if (!active.current) return;
		const current = live.current;
		const next = mergeTransaction(current.tx, response);
		current.onChange?.(next);
		setError("");
		if (next.status === "success" && !paid.current) {
			paid.current = true;
			toast("Thanh toán thành công");
			current.onPaid?.({ coin: true });
		} else if (next.status === "expired") toast("Giao dịch đã hết hạn", "info");
		else if (manual && next.status === "pending") toast("Chưa nhận được thanh toán", "info");
	};
	const check = async (manual = false) => {
		if (!active.current || locked.current || live.current.tx.status !== "pending") return;
		if (getPendingRequestCount() > 0) return;
		locked.current = true;
		setChecking(true);
		if (manual) setBusy("check");
		try {
			const result = await getTransaction(tx.code, { track: manual });
			apply(result, manual);
		} catch (failure) {
			if (!active.current) return;
			setError(failure.message || "Không thể kiểm tra giao dịch");
			if (manual) toastError(failure);
		} finally {
			locked.current = false;
			if (active.current) {
				setBusy("");
				setChecking(false);
			}
		}
	};
	const checkRef = (0, import_react.useRef)(check);
	checkRef.current = check;
	(0, import_react.useEffect)(() => {
		active.current = true;
		return () => {
			active.current = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!pending) return;
		let cancelled = false;
		let timer;
		const tick = async () => {
			if (cancelled) return;
			if (document.visibilityState !== "hidden") await checkRef.current();
			if (!cancelled) timer = setTimeout(tick, POLL);
		};
		tick();
		const clock = setInterval(() => setNow(Date.now()), 1e3);
		const onVisibility = () => {
			setNow(Date.now());
			if (document.visibilityState === "visible") checkRef.current();
		};
		document.addEventListener("visibilitychange", onVisibility);
		return () => {
			cancelled = true;
			clearTimeout(timer);
			clearInterval(clock);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, [pending]);
	const cancel = async () => {
		if (locked.current || !pending || getPendingRequestCount() > 0) return;
		locked.current = true;
		setBusy("cancel");
		try {
			const latest = await getTransaction(tx.code);
			if (!active.current) return;
			if (latest.status !== "pending") {
				apply(latest, false);
				setConfirmCancel(false);
				return;
			}
			const result = await cancelTransaction(tx.code);
			if (!active.current) return;
			live.current.onChange?.({
				...live.current.tx,
				status: "cancelled"
			});
			setConfirmCancel(false);
			toast(result.message || "Đã hủy giao dịch", "info");
		} catch (failure) {
			if (active.current) toastError(failure);
		} finally {
			locked.current = false;
			if (active.current) setBusy("");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open: true,
		title: "Thanh toán mua xu",
		onClose,
		closeDisabled: Boolean(busy),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Amount, { tx }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-end gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: tx.status }), pending && left != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-xs font-bold tabular-nums ${left <= 6e4 ? "text-bad" : "text-mute"}`,
						children: left > 0 ? `Còn ${formatCountdown(left)}` : "Đang xác nhận hết hạn"
					})]
				})]
			}),
			left !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { tx }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => copyText(tx.code, "Đã sao chép mã giao dịch"),
				className: "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-line bg-bg px-3 py-3 text-left hover:border-mute",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[10px] text-mute",
						children: "Mã giao dịch"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block break-all text-sm font-bold",
						children: tx.code
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCopy, {
					size: 16,
					className: "shrink-0 text-mute"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-bad/30 bg-bad/10 p-3 text-xs text-bad",
				children: error
			}),
			pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-start gap-2 text-[11px] leading-relaxed text-mute",
				children: [checking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {
					size: 14,
					className: "shrink-0 text-lime"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 size-1.5 shrink-0 rounded-full bg-ok" }), left === 0 ? "Không chuyển khoản thêm. Đang kiểm tra trạng thái chính thức từ máy chủ." : "Quét mã bằng ứng dụng ngân hàng và giữ nguyên nội dung chuyển khoản. Trang web tự kiểm tra định kỳ."]
			}), confirmCancel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-xl border border-bad/40 bg-bad/10 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs",
					children: "Hủy giao dịch này?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						disabled: Boolean(busy),
						onClick: () => setConfirmCancel(false),
						children: "Không"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						requestAction: true,
						loading: busy === "cancel",
						disabled: checking,
						onClick: cancel,
						children: "Hủy giao dịch"
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[auto_1fr] gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					disabled: Boolean(busy),
					onClick: () => setConfirmCancel(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconX, { size: 14 }), " Hủy"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					requestAction: true,
					loading: busy === "check",
					disabled: checking || Boolean(busy),
					onClick: () => check(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconRefresh, { size: 16 }), " Kiểm tra"]
				})]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "w-full",
				onClick: onClose,
				children: "Đóng"
			})
		]
	});
}
function PaymentDialog(props) {
	if (!props.tx?.code) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentContent, { ...props }, props.tx.code);
}
export { StatusBadge as a, STATUS as i, formatCountdown as n, IconQrcode as o, remainingMs as r, IconClock as s, PaymentDialog as t };
