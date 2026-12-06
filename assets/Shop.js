import { An as __toESM, At as putInCart, Cn as require_jsx_runtime, Ct as ownedValue, Dn as useParams, Dt as priceUnitLabel, En as useNavigate, Et as planCategoryCart, Ft as validAmount, Gt as Spinner, H as buy, It as Coin, Mt as removeCategoryFromCart, Nt as resolveCart, Ot as purchaseConditions, Pt as subtotalFor, R as createTransaction, Rt as SearchInput, Sn as Badge, St as ownedLabel, Tt as pathPurchaseStatus, Ut as Skeleton, V as ADMIN_MAX_QTY, Vt as PagerSkeleton, Wt as ErrorState, Xt as Select, _n as IconChevronRight, _t as lineMaximum, an as Button, at as cartLineId, bn as IconAlertTriangle, bt as nodePurchaseStatus, c as formatNumber, ct as clampCartQuantity, dt as hasMultipleOptions, en as Dialog, fn as IconRefresh, ft as hasOptions, gn as IconCircleCheck, gt as leafPaths, ht as isAvailable, i as searchText, in as Field, it as cartCount, jt as putManyInCart, kn as require_react, kt as purchasedQuantity, lt as createCartLine, mt as inspectPath, nn as toast, on as useRequestPending, ot as cartPayload, pt as hasValidPrice, r as matches, rn as toastError, rt as isAdmin, sn as getPendingRequestCount, st as cartTotal, u as formatVietnameseDong, un as IconX, ut as effectiveDisplay, vn as IconCheck, vt as minimumSubtotal, wt as pathKeys, xn as createReactComponent, xt as nodeType, yt as nodeOptions } from "./index.js";
import { t as IconTrash } from "./IconTrash.js";
import { n as IconPencil, t as usePaginatedData } from "./usePaginatedData.js";
import { o as IconQrcode, s as IconClock, t as PaymentDialog } from "./PaymentDialog.js";
import { n as IconLock } from "./clipboard.js";
import { t as IconPlus } from "./IconPlus.js";
import { t as Tile } from "./Tile.js";
import { t as CatalogIcon } from "./CatalogIcon.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconMinus = /* @__PURE__ */ createReactComponent("outline", "minus", "Minus", [["path", {
	"d": "M5 12l14 0",
	"key": "svg-0"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPackageOff = /* @__PURE__ */ createReactComponent("outline", "package-off", "PackageOff", [
	["path", {
		"d": "M8.812 4.793l3.188 -1.793l8 4.5v8.5m-2.282 1.784l-5.718 3.216l-8 -4.5v-9l2.223 -1.25",
		"key": "svg-0"
	}],
	["path", {
		"d": "M14.543 10.57l5.457 -3.07",
		"key": "svg-1"
	}],
	["path", {
		"d": "M12 12v9",
		"key": "svg-2"
	}],
	["path", {
		"d": "M12 12l-8 -4.5",
		"key": "svg-3"
	}],
	["path", {
		"d": "M16 5.25l-4.35 2.447m-2.564 1.442l-1.086 .611",
		"key": "svg-4"
	}],
	["path", {
		"d": "M3 3l18 18",
		"key": "svg-5"
	}]
]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPlayerPlay = /* @__PURE__ */ createReactComponent("outline", "player-play", "PlayerPlay", [["path", {
	"d": "M7 4v16l13 -8l-13 -8",
	"key": "svg-0"
}]]);
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconShoppingCart = /* @__PURE__ */ createReactComponent("outline", "shopping-cart", "ShoppingCart", [
	["path", {
		"d": "M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
		"key": "svg-0"
	}],
	["path", {
		"d": "M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
		"key": "svg-1"
	}],
	["path", {
		"d": "M17 17h-11v-14h-2",
		"key": "svg-2"
	}],
	["path", {
		"d": "M6 5l14 1l-1 7h-13",
		"key": "svg-3"
	}]
]);
// src/features/shop/shopFilters.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var SHOP_FILTER_OPTIONS = Object.freeze([
	{
		value: "all",
		label: "Tất cả vật phẩm"
	},
	{
		value: "owned",
		label: "Đã sở hữu"
	},
	{
		value: "unowned",
		label: "Chưa sở hữu"
	},
	{
		value: "available",
		label: "Có thể mua"
	},
	{
		value: "locked",
		label: "Chưa thể mua"
	},
	{
		value: "cart",
		label: "Trong giỏ hàng"
	}
]);
function ownershipStatus(node) {
	const current = ownedValue(node?.owned);
	if (current !== null) return current;
	const statuses = nodeOptions(node).map((child) => ownershipStatus(child));
	if (statuses.includes(true)) return true;
	if (statuses.includes(false)) return false;
	return null;
}
function matchesShopFilter(product, filter, { cart = [], category = "", accountLimit = 100, now = Date.now() } = {}) {
	switch (filter) {
		case "owned": return ownershipStatus(product) === true;
		case "unowned": return ownershipStatus(product) === false;
		case "available": return isAvailable(product, accountLimit, now);
		case "locked": return !isAvailable(product, accountLimit, now);
		case "cart": return cart.some((item) => item.category === category && item.key === product.key);
		default: return true;
	}
}
// src/shared/components/payment/TopUp.jsx
var import_jsx_runtime = require_jsx_runtime();
var PRESETS = [
	20,
	50,
	100,
	200,
	500,
	1e3
];
var STEPS = [
	"Chọn số xu và tạo mã QR",
	"Quét mã bằng ứng dụng ngân hàng",
	"Xu được cộng khi thanh toán thành công"
];
function BalanceAside({ coins, adding }) {
	const validBalance = Number.isSafeInteger(coins) && coins >= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "ui-card flex min-w-0 flex-col gap-5 p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs font-semibold text-mute",
					children: "Số dư hiện tại"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 flex items-center gap-2 break-all text-2xl font-extrabold text-coin tabular-nums sm:text-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 28 }), formatNumber(coins)]
				}),
				validBalance && adding > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-mute tabular-nums",
					children: ["Sau khi nạp: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "text-fg",
						children: [formatNumber(coins + adding), " xu"]
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-3 border-t border-line pt-4 text-xs text-mute",
				children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-6 shrink-0 place-items-center rounded-lg bg-raise text-[11px] font-bold text-fg",
						children: index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "pt-0.5 leading-relaxed",
						children: step
					})]
				}, step))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-auto border-t border-line pt-4 text-[11px] text-mute",
				children: "Xem và tiếp tục giao dịch chưa thanh toán ở trang Tài khoản."
			})
		]
	});
}
function TopUp({ user, onPaid }) {
	const [coin, setCoin] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [transaction, setTransaction] = (0, import_react.useState)(null);
	const running = (0, import_react.useRef)(false);
	const amount = Number(coin) || 0;
	const valid = Number.isSafeInteger(amount) && amount >= 20 && Number.isSafeInteger(amount * 100);
	const pick = (value) => {
		setCoin(String(value));
		setError("");
	};
	const submit = async (event) => {
		event.preventDefault();
		if (running.current || getPendingRequestCount() > 0 || transaction) return;
		if (!valid) return setError(`Nhập số xu nguyên, tối thiểu 20 xu`);
		running.current = true;
		setBusy(true);
		try {
			const response = await createTransaction(amount);
			if (typeof response.code !== "string" || !response.code || typeof response.qr !== "string" || !response.qr) throw new Error("Chưa nhận được thông tin QR hợp lệ. Kiểm tra danh sách giao dịch trước khi tạo lại.");
			setTransaction({
				code: response.code,
				qr: response.qr,
				coin: amount,
				amount: amount * 100,
				status: "pending",
				expiredAt: null
			});
			toast(response.message || "Đã tạo giao dịch", "info");
		} catch (failure) {
			toastError(failure);
			setError(failure.message || "Không tạo được giao dịch");
		} finally {
			running.current = false;
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid animate-fade gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				noValidate: true,
				className: "ui-card min-w-0 space-y-5 p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "ui-heading",
						children: "Mua xu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ui-description mt-1",
						children: "Chọn số xu và thanh toán bằng mã QR ngân hàng."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						role: "group",
						"aria-label": "Chọn nhanh số xu",
						children: PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy,
							onClick: () => pick(preset),
							"aria-pressed": amount === preset,
							className: `flex min-h-14 min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border text-sm font-bold tabular-nums transition-colors disabled:opacity-50 ${amount === preset ? "border-coin bg-coin/10 text-coin" : "border-line bg-bg text-fg hover:border-mute"}`,
							children: [
								formatNumber(preset),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-medium text-mute",
									children: "xu"
								})
							]
						}, preset))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Số xu",
						hint: `Tối thiểu 20`,
						inputMode: "numeric",
						placeholder: "Nhập số xu",
						disabled: busy,
						value: coin,
						onChange: (event) => pick(event.target.value.replace(/\D/g, "").slice(0, 9)),
						error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-mute",
							children: "Số tiền thanh toán"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-coin",
							children: valid ? formatVietnameseDong(amount * 100) : "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						loading: busy,
						disabled: !valid || Boolean(transaction),
						className: "min-h-12 w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconQrcode, { size: 18 }),
							" Tạo mã QR ",
							valid && `· ${formatNumber(amount)} xu`
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceAside, {
				coins: user.coins,
				adding: valid ? amount : 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentDialog, {
				tx: transaction,
				onClose: () => setTransaction(null),
				onChange: setTransaction,
				onPaid: () => {
					setCoin("");
					onPaid?.({ coin: true });
				}
			})
		]
	});
}
// src/features/shop/config.js
var TOPUP = "topup";
// src/features/shop/QuantityPicker.jsx
function QuantityPicker({ value, label = "Số lượng", min = 1, step = 1, max, unit, disabled = false, onChange, onEnter, compact = false }) {
	const [draft, setDraft] = (0, import_react.useState)(String(value));
	(0, import_react.useEffect)(() => setDraft(String(value)), [
		value,
		min,
		step,
		max
	]);
	const validRange = Number.isSafeInteger(min) && min > 0 && Number.isSafeInteger(max) && Number.isSafeInteger(step) && step > 0 && max >= min;
	const locked = disabled || !validRange;
	const rules = {
		min,
		step,
		max
	};
	const invalid = !locked && (draft.trim() === "" || !validAmount(Number(draft), rules));
	const change = (next) => {
		if (locked) return;
		const amount = clampCartQuantity(next, max, min, step);
		setDraft(String(amount));
		if (amount !== value) onChange(amount);
	};
	const restore = () => setDraft(String(value));
	const buttonClass = "grid shrink-0 cursor-pointer place-items-center text-mute transition hover:bg-raise hover:text-fg disabled:cursor-not-allowed disabled:opacity-30";
	const format = (number) => Number.isFinite(number) ? number.toLocaleString("vi-VN") : "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-1.5 text-[11px] font-medium text-mute",
				children: [
					label,
					unit ? ` (${unit})` : "",
					" · Tối thiểu ",
					format(min),
					" · Bước ",
					format(step),
					" · Tối đa ",
					format(max)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `ui-quantity flex items-stretch overflow-hidden rounded-lg border bg-bg focus-within:border-lime ${invalid ? "border-bad" : "border-line"} ${compact ? "h-10" : "h-12"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Giảm số lượng",
						disabled: locked || value <= min,
						onClick: () => change(value - step),
						className: `${buttonClass} ${compact ? "w-10" : "w-12"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMinus, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						inputMode: "numeric",
						"aria-label": label,
						"aria-invalid": invalid || void 0,
						value: draft,
						disabled: locked,
						onChange: (event) => {
							const text = event.target.value;
							if (!/^\d*$/.test(text)) return;
							setDraft(text);
							const amount = Number(text);
							if (text && validAmount(amount, rules)) onChange(amount);
						},
						onBlur: () => {
							if (invalid) restore();
						},
						onKeyDown: (event) => {
							if (event.key === "Escape") {
								event.stopPropagation();
								restore();
							} else if (event.key === "Enter") {
								event.preventDefault();
								if (!invalid && Number(draft) === value) onEnter?.();
								else restore();
							}
						},
						className: "min-w-0 w-0 flex-1 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Tăng số lượng",
						disabled: locked || value >= max,
						onClick: () => change(value + step),
						className: `${buttonClass} ${compact ? "w-10" : "w-12"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconPlus, { size: 16 })
					})
				]
			}),
			compact && validRange && max > min && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex items-center justify-between gap-2 text-[10px] text-mute",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 wrap-break-word",
					children: [
						"Tối đa ",
						format(max),
						unit ? ` ${unit}` : ""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: locked || value === max,
					onClick: () => change(max),
					className: "min-h-7 shrink-0 rounded-md border border-line bg-raise px-2 font-bold text-fg hover:border-lime disabled:opacity-40",
					children: "Tối đa"
				})]
			}),
			invalid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "mt-1 text-[10px] text-bad",
				children: "Nhập đúng mốc số lượng hợp lệ."
			}),
			!compact && validRange && max > min && (max - min) / step <= 1e3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				"aria-label": `${label} — thanh trượt`,
				min,
				max,
				step,
				value: clampCartQuantity(value, max, min, step),
				disabled: locked,
				onChange: (event) => change(event.target.value),
				"aria-valuetext": `${value}${unit ? ` ${unit}` : ""}`,
				className: "mt-3 w-full cursor-pointer accent-lime"
			}),
			!compact && validRange && max > min && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4",
				children: [.../* @__PURE__ */ new Set([
					min,
					Math.min(max, min + step),
					Math.min(max, min + 4 * step),
					max
				])].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": value === number,
					disabled: locked,
					onClick: () => change(number),
					className: `min-h-9 rounded-lg border px-1 text-[11px] font-bold tabular-nums ${value === number ? "border-lime bg-lime text-bg" : "border-line bg-raise text-mute"}`,
					children: format(number)
				}, number))
			})
		]
	});
}
// src/features/shop/PurchaseConditions.jsx
function PurchaseConditions({ path, onlyUnmet = false, compact = false }) {
	const conditions = purchaseConditions(path).filter((condition) => !onlyUnmet || !condition.met);
	if (!conditions.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compact ? "min-w-0 space-y-1" : "min-w-0 space-y-2 rounded-xl border border-line bg-bg p-3",
		children: [!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-bold",
			children: "Điều kiện mua"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1.5",
			children: conditions.map((condition) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: `flex min-w-0 items-start gap-1.5 text-[11px] leading-relaxed ${condition.met ? "text-mute" : "text-bad"}`,
				children: [
					condition.met ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheck, {
						size: 14,
						className: "mt-0.5 shrink-0 text-ok"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconX, {
						size: 14,
						className: "mt-0.5 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 wrap-break-word",
						children: condition.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: condition.met ? " (Đã đạt)" : " (Chưa đạt)"
					})
				]
			}, condition.name))
		})]
	});
}
// src/features/shop/ShopNodeSelector.jsx
function ShopNodeSelector({ node, path = [], onChange, ancestors = [], accountLimit, now }) {
	const id = (0, import_react.useId)();
	const [query, setQuery] = (0, import_react.useState)("");
	const options = nodeOptions(node);
	const selected = options.find((child) => child.key === path[0]);
	const needle = searchText(query);
	const visible = options.filter((child) => searchText(`${child.name || ""} ${child.key}`).includes(needle));
	const { rows, pager } = usePaginatedData(visible, JSON.stringify([node?.key, needle]));
	if (!options.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: "min-w-0 space-y-3 rounded-xl border border-line bg-bg p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
				className: "px-1 text-xs font-bold",
				children: [node.name || node.key, " · Chọn một"]
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-mute",
				children: ["Đang chọn: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "text-fg",
					children: selected.name || selected.key
				})]
			}),
			options.length > 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
				label: "Tìm lựa chọn",
				placeholder: "Tìm theo tên hoặc mã…",
				value: query,
				onChange: setQuery
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 md:grid-cols-2",
				children: [rows.map((child) => {
					const prefix = [...ancestors, node];
					const status = nodePurchaseStatus(child, accountLimit, now, prefix);
					const active = selected === child;
					const leaves = leafPaths(child);
					const childPath = leaves.find((candidate) => !inspectPath([...prefix, ...candidate], accountLimit, now).error) || leaves[0] || [];
					const display = effectiveDisplay([...prefix, child]);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `min-w-0 space-y-2 rounded-lg border p-2.5 ${active ? "border-lime bg-lime/10" : "border-line bg-panel hover:border-mute"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex min-w-0 cursor-pointer items-start gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: id,
										className: "mt-1 size-4 shrink-0",
										checked: active,
										onChange: () => onChange([child.key, ...childPath.slice(1).map((part) => part.key)])
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p: display }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block wrap-break-word text-xs font-bold",
												children: child.name || child.key
											}),
											ownedLabel(child) && !(status.kind === "owned" && child.owned === true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "mt-1 block wrap-break-word text-[11px] text-mute",
												children: [ownedLabel(child), typeof child.owned === "number" && display.unit ? ` ${display.unit}` : ""]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `mt-1 block text-[11px] ${status.kind === "owned" ? "text-ok" : status.kind === "available" ? "text-lime" : "text-mute"}`,
												children: status.label
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseConditions, {
								path: [...prefix, child],
								onlyUnmet: true,
								compact: true
							}),
							status.kind !== "available" && status.kind !== "owned" && status.kind !== "conditions" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block wrap-break-word text-[11px] text-mute",
								children: status.message
							})
						]
					}, child.key);
				}), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-3 text-center text-xs text-mute md:col-span-2",
					children: "Không có lựa chọn phù hợp."
				})]
			}),
			visible.length > 10 && pager,
			selected && nodeOptions(selected).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopNodeSelector, {
				node: selected,
				path: path.slice(1),
				ancestors: [...ancestors, node],
				accountLimit,
				now,
				onChange: (next) => onChange([selected.key, ...next])
			}, selected.key)
		]
	});
}
// src/features/shop/MultipleOptionsDialog.jsx
function MultipleOptionsDialog({ item, category, tabs, user, entries = [], maxQuantity = 100, now = Date.now(), ready = true, onAdd, onClose, onTopUp }) {
	const [selected, setSelected] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	const [query, setQuery] = (0, import_react.useState)("");
	const [onlyAvailable, setOnlyAvailable] = (0, import_react.useState)(false);
	const [bulkError, setBulkError] = (0, import_react.useState)("");
	const baseline = (0, import_react.useMemo)(() => entries.map((entry) => createCartLine(entry.category, entry.key, entry.amount, entry.path)), [entries]);
	const existing = (0, import_react.useMemo)(() => new Map(entries.map((entry) => [entry.lineId, entry])), [entries]);
	const options = (0, import_react.useMemo)(() => nodeOptions(item).map((child) => {
		const path = [item, child];
		const info = inspectPath(path, maxQuantity, now);
		const status = pathPurchaseStatus(path, maxQuantity, now, info);
		const line = createCartLine(category?.id, item.key, info.rules?.min ?? 1, [child.key]);
		const current = existing.get(cartLineId(line));
		return {
			child,
			info,
			line,
			status,
			inCart: Boolean(current),
			current,
			display: effectiveDisplay(path),
			available: status.kind === "available",
			price: info.error ? null : subtotalFor(info, line.amount)
		};
	}), [
		item,
		category?.id,
		existing,
		maxQuantity,
		now
	]);
	const needle = searchText(query);
	const visible = options.filter(({ child, available }) => (!onlyAvailable || available) && searchText(`${child.name || ""} ${child.key}`).includes(needle));
	const { rows: optionRows, pager: optionPager } = usePaginatedData(visible, JSON.stringify([
		item.key,
		needle,
		onlyAvailable
	]));
	const selectable = visible.filter((option) => option.available);
	const chosen = options.filter((option) => option.available && selected.has(option.child.key));
	const lines = chosen.map(({ child, line }) => ({
		...line,
		amount: selected.get(child.key)
	}));
	const selectedTotal = chosen.reduce((sum, { child, info }) => {
		const subtotal = subtotalFor(info, selected.get(child.key));
		return subtotal == null ? NaN : sum + subtotal;
	}, 0);
	const preview = (0, import_react.useMemo)(() => {
		if (!lines.length) return {
			total: entries.some((entry) => entry.invalid) ? null : cartTotal(entries),
			error: ""
		};
		try {
			const next = putManyInCart(baseline, lines, tabs, maxQuantity, now);
			const resolved = resolveCart(next, tabs, maxQuantity, now);
			const total = cartTotal(resolved);
			if (!Number.isSafeInteger(total)) throw new Error("Tổng tiền không hợp lệ");
			return {
				total: resolved.some((entry) => entry.invalid) ? null : total,
				entries: resolved,
				error: "",
				hasInvalid: resolved.some((entry) => entry.invalid)
			};
		} catch (error) {
			return {
				total: null,
				error: error.message
			};
		}
	}, [
		baseline,
		selected,
		options,
		tabs,
		maxQuantity,
		now,
		entries
	]);
	const toggle = (option) => {
		setBulkError("");
		setSelected((previous) => {
			const next = new Map(previous);
			const key = option.child.key;
			if (next.has(key)) next.delete(key);
			else if (option.available) next.set(key, option.current?.amount ?? option.line.amount);
			return next;
		});
	};
	const selectMaximum = () => {
		setBulkError("");
		try {
			const outside = lines.filter((line) => !selectable.some((option) => cartLineId(option.line) === cartLineId(line)));
			const base = outside.length ? putManyInCart(baseline, outside, tabs, maxQuantity, now) : baseline;
			const scoped = {
				...item,
				options: selectable.map((option) => option.child)
			};
			const plan = planCategoryCart(base, category.id, [scoped], tabs, maxQuantity, now);
			const amounts = new Map(plan.cart.map((line) => [cartLineId(line), line.amount]));
			setSelected((previous) => {
				const next = new Map(previous);
				for (const option of selectable) {
					const amount = amounts.get(cartLineId(option.line));
					if (amount != null) next.set(option.child.key, amount);
				}
				return next;
			});
			if (plan.skipped) setBulkError(`Bỏ qua ${plan.skipped} lựa chọn do giới hạn hoặc trùng action.`);
		} catch (error) {
			setBulkError(error.message);
		}
	};
	const changeAmount = (key, value, rules) => {
		setBulkError("");
		if (!validAmount(value, rules)) return;
		setSelected((previous) => {
			if (!previous.has(key)) return previous;
			const next = new Map(previous);
			next.set(key, value);
			return next;
		});
	};
	const shortage = Number.isSafeInteger(user?.coins) && user.coins >= 0 && preview.total != null ? Math.max(0, preview.total - user.coins) : 0;
	const canAdd = ready && chosen.length > 0 && !preview.error && Number.isSafeInteger(selectedTotal);
	const blockedSelections = selected.size - chosen.length;
	const footer = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Đã chọn ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(chosen.length) }),
					" lựa chọn"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					size: "sm",
					disabled: !selected.size,
					onClick: () => {
						setSelected(/* @__PURE__ */ new Map());
						setBulkError("");
					},
					children: "Bỏ chọn tất cả"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-mute",
					children: "Giá các dòng đã chọn"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1 font-bold text-coin",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 16 }),
						Number.isSafeInteger(selectedTotal) ? formatNumber(selectedTotal) : "—",
						" xu"
					]
				})]
			}),
			preview.total != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-mute",
				children: [
					"Tổng giỏ sau cập nhật: ",
					formatNumber(preview.total),
					" xu"
				]
			}),
			blockedSelections > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: "text-[11px] text-bad",
				children: [blockedSelections, " lựa chọn không còn khả dụng; chỉ lưu các lựa chọn hợp lệ."]
			}),
			preview.hasInvalid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-[11px] text-mute",
				children: "Giỏ còn dòng không hợp lệ; tổng thanh toán sẽ được xác nhận sau khi sửa."
			}),
			preview.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-[11px] text-bad wrap-break-word",
				children: preview.error
			}),
			!ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-[11px] text-mute",
				children: "Chờ cửa hàng cập nhật."
			}),
			shortage > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "quiet",
				size: "sm",
				className: "w-full text-coin!",
				onClick: onTopUp,
				children: [
					"Thiếu ",
					formatNumber(shortage),
					" xu · Mua xu"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "w-full",
				disabled: !canAdd,
				onClick: () => onAdd(lines),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, { size: 16 }),
					" ",
					chosen.some((option) => option.inCart) ? "Cập nhật" : "Thêm",
					" ",
					formatNumber(chosen.length),
					" lựa chọn vào giỏ"
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: Boolean(item),
		title: `Chọn · ${item.name || item.key}`,
		onClose,
		size: "lg",
		footer,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						p: item,
						size: "lg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-mute",
								children: category?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "wrap-break-word text-base font-extrabold",
								children: item.name || item.key
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-mute",
								children: [
									options.length,
									" lựa chọn · ",
									options.filter((option) => option.available).length,
									" có thể thêm"
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						label: "Tìm lựa chọn",
						placeholder: "Tìm theo tên hoặc mã…",
						value: query,
						onChange: setQuery
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-center gap-2 text-xs text-mute",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: onlyAvailable,
								onChange: (event) => setOnlyAvailable(event.target.checked),
								className: "size-4 accent-lime"
							}), "Chỉ hiện lựa chọn có thể thêm"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: !selectable.length,
							onClick: selectMaximum,
							children: "Chọn tất cả kết quả (tối đa)"
						})]
					})]
				}),
				bulkError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-xs text-coin",
					children: bulkError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 rounded-lg md:grid-cols-2",
					children: [optionRows.map((option) => {
						const { child, status, inCart, available, price, info, current, display } = option;
						const checked = available && selected.has(child.key);
						const owned = ownedLabel(child);
						const rules = info.rules;
						const amount = checked ? selected.get(child.key) : current?.amount ?? option.line.amount;
						const subtotal = checked ? subtotalFor(info, amount) : price;
						const unit = priceUnitLabel(rules, display.unit);
						const draftEntry = preview.entries?.find((entry) => entry.lineId === cartLineId(option.line));
						const max = draftEntry ? lineMaximum(draftEntry, preview.entries) : rules?.max;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `min-w-0 space-y-2 rounded-lg border p-3 ${checked ? "border-lime bg-lime/10" : "border-line bg-bg"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									title: status.message,
									className: `flex min-w-0 items-start gap-2 ${available ? "cursor-pointer" : ""}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked,
											disabled: !available,
											onChange: () => toggle(option),
											className: "mt-1 size-4 shrink-0 accent-lime"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p: display }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block wrap-break-word text-xs font-bold",
													children: child.name || child.key
												}),
												owned && !(status.kind === "owned" && child.owned === true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-1 block wrap-break-word text-[11px] text-mute",
													children: [owned, typeof child.owned === "number" && child.unit ? ` ${child.unit}` : ""]
												}),
												inCart && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-1 block text-[11px] text-lime",
													children: ["Trong giỏ: ", formatNumber(current.amount)]
												}),
												status.kind !== "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `mt-1 block text-[11px] ${status.kind === "owned" ? "text-ok" : "text-mute"}`,
													children: status.label
												}),
												display.price != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-1 flex flex-wrap items-center gap-1 text-[11px] text-coin",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 13 }),
														formatNumber(display.price),
														" xu",
														unit ? ` / ${unit}` : ""
													]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseConditions, {
									path: [item, child],
									onlyUnmet: true,
									compact: true
								}),
								(item.conditions?.some((c) => c.met === true && c.name) || child.conditions?.some((c) => c.met === true && c.name)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "text-[11px] text-mute",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer",
										children: "Xem toàn bộ điều kiện"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseConditions, {
											path: [item, child],
											compact: true
										})
									})]
								}),
								status.kind !== "available" && status.kind !== "conditions" && status.kind !== "owned" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-mute wrap-break-word",
									children: status.message
								}),
								checked && rules?.quantity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-mute",
											children: [
												rules.mode === "target" ? "Giá trị đích" : "Số lượng cộng thêm",
												" · ",
												formatNumber(rules.min),
												"–",
												formatNumber(max),
												" · Bước ",
												formatNumber(rules.step)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuantityPicker, {
											compact: true,
											label: `${child.name || child.key} — ${rules.mode === "target" ? "giá trị đích" : "số lượng"}`,
											value: amount,
											min: rules.min,
											max,
											step: rules.step,
											unit: info.display?.unit,
											onChange: (value) => changeAmount(child.key, value, {
												...rules,
												max
											})
										}),
										rules.mode === "target" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-mute",
											children: ["Tăng thêm: ", formatNumber(purchasedQuantity(rules, amount))]
										})
									]
								}),
								checked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-right text-xs font-bold text-coin",
									children: [
										"Thành tiền: ",
										subtotal == null ? "—" : formatNumber(subtotal),
										" xu"
									]
								})
							]
						}, child.key);
					}), !visible.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-4 text-center text-xs text-mute sm:col-span-2",
						children: "Không có lựa chọn phù hợp."
					})]
				}),
				visible.length > 10 && optionPager
			]
		})
	});
}
// src/features/shop/BuyDialog.jsx
var idFor = (path) => JSON.stringify(path);
function SingleOptionDialog({ item, category, tabs, user, entries = [], editLine, maxQuantity = 100, now = Date.now(), ready = true, onAdd, onRemove, onClose, onTopUp }) {
	const paths = (0, import_react.useMemo)(() => leafPaths(item), [item]);
	const getPath = () => editLine?.path ?? entries.find((entry) => entry.category === category?.id && entry.key === item?.key)?.path ?? pathKeys(paths.find((path) => !inspectPath(path, maxQuantity, now).error) || paths[0] || []).slice(1);
	const [path, setPath] = (0, import_react.useState)(getPath);
	const selected = paths.find((candidate) => idFor(pathKeys(candidate).slice(1)) === idFor(path)) || [];
	const info = inspectPath(selected, maxQuantity, now);
	const status = pathPurchaseStatus(selected, maxQuantity, now, info);
	const existing = entries.find((entry) => entry.category === category?.id && entry.key === item?.key && idFor(entry.path) === idFor(path));
	const [amount, setAmount] = (0, import_react.useState)(() => editLine?.amount ?? existing?.amount ?? info.rules?.min ?? 1);
	const baseline = (0, import_react.useMemo)(() => entries.filter((entry) => entry.lineId !== editLine?.lineId).map((entry) => createCartLine(entry.category, entry.key, entry.amount, entry.path)), [entries, editLine?.lineId]);
	const line = createCartLine(category?.id, item?.key, amount, path);
	const capacity = (0, import_react.useMemo)(() => {
		if (!item || !category || info.error) return {
			max: 0,
			error: info.error || "Chưa chọn vật phẩm"
		};
		try {
			const minimum = createCartLine(category.id, item.key, info.rules.min, path);
			const initial = resolveCart(putInCart(baseline, minimum, tabs, maxQuantity, now), tabs, maxQuantity, now);
			const current = initial.find((entry) => entry.lineId === cartLineId(minimum));
			return {
				max: current ? lineMaximum(current, initial) : 0,
				error: ""
			};
		} catch (error) {
			return {
				max: 0,
				error: error.message
			};
		}
	}, [
		item,
		category,
		path,
		baseline,
		tabs,
		maxQuantity,
		now,
		info.error,
		info.rules?.min
	]);
	let error = capacity.error;
	let next = null;
	let total = null;
	const max = capacity.max;
	if (!error) try {
		if (!validAmount(amount, {
			...info.rules,
			max
		})) throw new Error("Số lượng không hợp lệ");
		next = putInCart(baseline, line, tabs, maxQuantity, now);
		const resolved = resolveCart(next, tabs, maxQuantity, now);
		total = resolved.some((entry) => entry.invalid) ? null : cartTotal(resolved);
	} catch (failure) {
		error = failure.message;
	}
	const display = effectiveDisplay(selected.length ? selected : item ? [item] : []);
	const rules = info.rules;
	const unavailable = status.kind !== "available";
	const owned = status.kind === "owned";
	const target = rules?.mode === "target";
	const delta = rules && validAmount(amount, {
		...rules,
		max
	}) ? purchasedQuantity(rules, amount) : null;
	const subtotal = delta == null ? null : subtotalFor(info, amount);
	const priceUnit = priceUnitLabel(rules, display.unit);
	const shortage = Number.isSafeInteger(user?.coins) && user.coins >= 0 && next && total != null ? Math.max(0, total - user.coins) : 0;
	let buttonLabel = existing || editLine ? "Cập nhật giỏ" : "Thêm vào giỏ";
	let BuyIcon = IconShoppingCart;
	if (error) BuyIcon = IconLock;
	if (owned) BuyIcon = IconCheck;
	if (unavailable) buttonLabel = status.label;
	const changePath = (nextPath) => {
		const candidate = paths.find((nodes) => idFor(pathKeys(nodes).slice(1)) === idFor(nextPath)) || [];
		const old = entries.find((entry) => entry.category === category.id && entry.key === item.key && idFor(entry.path) === idFor(nextPath));
		setPath(nextPath);
		setAmount(old?.amount ?? inspectPath(candidate, maxQuantity, now).rules?.min ?? 1);
	};
	const add = () => {
		if (ready && next && !error) onAdd(line, editLine?.lineId ?? null);
	};
	const footer = item ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 break-words",
						children: ["Đơn giá", priceUnit ? ` / ${priceUnit}` : ""]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 font-bold text-coin",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 14 }), display.price == null ? "—" : formatNumber(display.price)]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border-t border-line pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold",
						children: "Thành tiền"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 text-lg font-extrabold text-coin",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 18 }), subtotal == null ? "—" : formatNumber(subtotal)]
					})]
				})]
			}),
			shortage > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				className: "w-full",
				onClick: onTopUp,
				children: [
					"Thiếu ",
					formatNumber(shortage),
					" xu · Mua xu"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `grid gap-2 ${existing || editLine ? "grid-cols-2" : ""}`,
				children: [(existing || editLine) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "text-bad!",
					disabled: !ready,
					onClick: () => {
						onRemove((editLine || existing).lineId);
						onClose();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrash, { size: 15 }), " Xóa khỏi giỏ"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !ready || !next || !!error,
					onClick: add,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyIcon, { size: 16 }), buttonLabel]
				})]
			})
		]
	}) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!item,
		title: editLine ? "Sửa vật phẩm trong giỏ" : "Chi tiết vật phẩm",
		onClose,
		footer,
		children: item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						p: display.key ? display : item,
						size: "lg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-mute",
								children: category?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "wrap-break-word text-base font-extrabold",
								children: item.name || item.key
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "break-all text-[10px] text-mute",
								children: item.key
							}),
							ownedLabel(display) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-mute",
								children: [ownedLabel(display), typeof display.owned === "number" && display.unit ? ` ${display.unit}` : ""]
							}),
							display.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 break-words text-xs text-mute",
								children: display.description
							})
						]
					})]
				}),
				hasOptions(item) && !(editLine && nodeType(item) === "multiple") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopNodeSelector, {
					node: item,
					path,
					onChange: changePath,
					accountLimit: maxQuantity,
					now
				}),
				selected.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "break-words text-xs text-mute",
					children: selected.slice(1).map((node) => node.name || node.key).join(" · ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseConditions, { path: selected }),
				selected.filter((node) => node.startTime != null || node.endTime != null).map((node, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px] text-mute",
					children: [
						node.name || node.key,
						node.startTime != null && ` · Từ ${new Date(node.startTime).toLocaleString("vi-VN")}`,
						node.endTime != null && ` · Đến ${new Date(node.endTime).toLocaleString("vi-VN")}`
					]
				}, index)),
				target && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 rounded-lg border border-line bg-bg p-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Đặt giá trị đích"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-mute",
							children: [
								"Hiện tại: ",
								formatNumber(rules.current),
								display.unit ? ` ${display.unit}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Giá trị sau mua: ",
							formatNumber(amount),
							" · Tăng thêm: ",
							delta == null ? "—" : formatNumber(delta),
							display.unit ? ` ${display.unit}` : ""
						] })
					]
				}),
				rules?.quantity && max >= rules.min && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuantityPicker, {
					label: target ? "Giá trị đích" : "Số lượng cộng thêm",
					value: amount,
					min: rules.min,
					step: rules.step,
					max,
					unit: display.unit,
					onChange: (value) => setAmount(clampCartQuantity(value, max, rules.min, rules.step)),
					onEnter: add
				}),
				selected.some((node) => node.limit != null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-mute",
					children: ["Giới hạn mua: ", formatNumber(Math.min(...selected.map((node) => node.limit ?? 1e400)))]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: owned ? "status" : "alert",
					className: `rounded-lg border p-3 text-xs ${owned ? "border-ok/30 bg-ok/10 text-ok" : "border-bad/40 bg-bad/10 text-bad"}`,
					children: unavailable ? status.message : error
				}),
				!ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-xs text-mute",
					children: "Chờ dữ liệu cửa hàng cập nhật trước khi thêm."
				})
			]
		})
	});
}
function BuyDialog(props) {
	if (!props.editLine && hasMultipleOptions(props.item)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultipleOptionsDialog, { ...props });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleOptionDialog, { ...props });
}
// src/features/shop/CartDialog.jsx
function CartDialog({ open, entries, coins, ready, buying, uncertain = false, onReconcile, requestPending = false, accountLimit = 100, tabs = [], onClose, onQuantity, onEdit, onRemove, onClear, onBuy, onTopUp }) {
	const { rows, pager } = usePaginatedData(entries, open);
	const total = cartTotal(entries);
	const validBalance = Number.isSafeInteger(coins) && coins >= 0;
	const shortage = validBalance ? Math.max(0, total - coins) : null;
	const invalid = entries.filter((entry) => entry.invalid);
	const payload = cartPayload(entries);
	const overLimit = payload.length > 5e3 || new TextEncoder().encode(JSON.stringify({ items: payload })).byteLength > 1048576;
	const canBuy = entries.length > 0 && ready && !buying && !requestPending && !uncertain && invalid.length === 0 && validBalance && shortage === 0 && Number.isSafeInteger(total) && entries.length <= 5e3 && !overLimit;
	const footer = entries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "space-y-2 rounded-lg bg-bg p-2.5 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-mute",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Số dư hiện tại" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatNumber(coins) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-mute",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Sau khi mua" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: shortage > 0 ? "text-bad" : "",
							children: !validBalance || invalid.length || !ready ? "—" : shortage ? `Thiếu ${formatNumber(shortage)}` : formatNumber(coins - total)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 border-t border-line pt-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-extrabold",
							children: "Tổng thanh toán"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "flex items-center gap-1 text-lg font-extrabold text-coin",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 18 }), invalid.length || !ready ? "—" : formatNumber(total)]
						})]
					})
				]
			}),
			invalid.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-start gap-2 text-[11px] text-bad",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconAlertTriangle, {
						size: 16,
						className: "shrink-0"
					}),
					invalid.length,
					" dòng không hợp lệ. Hãy chỉnh sửa hoặc xóa trước khi mua."
				]
			}),
			overLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-[11px] text-bad",
				children: "Đơn hàng vượt 5.000 action hoặc 1 MiB. Hãy chia nhỏ giỏ hàng."
			}),
			!ready && !buying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-[11px] text-mute",
				children: "Chưa thể thanh toán. Chờ dữ liệu cửa hàng được xác nhận."
			}),
			!validBalance && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-mute",
				children: "Chưa xác nhận được số dư tài khoản."
			}),
			shortage > 0 && ready && !invalid.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				disabled: buying,
				onClick: onTopUp,
				className: "w-full text-coin!",
				children: [
					"Thiếu ",
					formatNumber(shortage),
					" xu · Mua thêm"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				requestAction: true,
				className: "w-full",
				loading: buying,
				disabled: !canBuy,
				onClick: onBuy,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, { size: 17 }),
					" Mua tất cả · ",
					formatNumber(entries.length),
					" dòng"
				]
			})
		]
	}) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		title: "Giỏ hàng",
		onClose,
		size: "lg",
		footer,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-mute",
						children: [
							formatNumber(entries.length),
							" dòng · ",
							formatNumber(cartCount(entries)),
							" vật phẩm"
						]
					}), entries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "quiet",
						size: "sm",
						disabled: buying,
						onClick: onClear,
						className: "text-bad!",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrash, { size: 14 }), " Xóa tất cả"]
					})]
				}),
				buying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "rounded-lg bg-bg p-3 text-xs text-mute",
					children: "Đang xử lý đơn hàng. Bạn có thể đóng cửa sổ và xem trang khác."
				}),
				uncertain && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "space-y-2 rounded-xl border border-coin/30 bg-coin/10 p-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-coin",
							children: "Chưa xác nhận được kết quả mua"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Không gửi lại đơn trước khi kiểm tra vật phẩm trong game và số dư. Tải dữ liệu mới để đối chiếu." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							requestAction: true,
							variant: "ghost",
							size: "sm",
							disabled: buying,
							onClick: onReconcile,
							children: "Đã đối chiếu · Tải lại"
						})
					]
				}),
				!entries.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 rounded-xl border border-dashed border-line py-8 text-center text-xs text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, {
						size: 30,
						stroke: 1.5
					}), " Chưa có vật phẩm nào trong giỏ."]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: rows.map((entry) => {
						const max = lineMaximum(entry, entries, accountLimit);
						const owned = entry.purchaseStatus?.kind === "owned";
						const InvalidIcon = owned ? IconCheck : IconAlertTriangle;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `rounded-xl border bg-bg p-3 ${owned ? "border-ok/30" : entry.invalid ? "border-bad/40" : "border-line"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p: entry.display || entry.node }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate text-[10px] text-mute",
													children: tabs?.find((tab) => tab.id === entry.category)?.name || entry.category
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "break-words text-xs font-bold",
													children: entry.node?.name || entry.key
												}),
												entry.rules?.mode === "target" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-[11px] text-mute",
													children: [
														"Hiện tại ",
														formatNumber(entry.rules.current),
														" → ",
														formatNumber(entry.amount),
														" · +",
														formatNumber(entry.purchased),
														entry.display?.unit ? ` ${entry.display.unit}` : ""
													]
												}),
												entry.labels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 break-words text-[11px] text-mute",
													children: entry.labels.join(" · ")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 flex flex-wrap items-center gap-1 text-[11px] text-coin",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 13 }),
														entry.rules ? formatNumber(entry.unitPrice) : "—",
														" xu",
														entry.rules && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-mute",
															children: ["/ ", priceUnitLabel(entry.rules, entry.display?.unit)]
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Xóa ${entry.node?.name || entry.key} khỏi giỏ`,
											disabled: buying,
											onClick: () => onRemove(entry.lineId),
											className: "grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-bad/10 hover:text-bad disabled:opacity-50",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconX, { size: 16 })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex min-w-0 flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											size: "sm",
											disabled: buying || !entry.node,
											onClick: () => onEdit(entry),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconPencil, { size: 15 }), " Sửa"]
										}), entry.rules?.quantity && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-44 max-w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuantityPicker, {
												compact: true,
												label: entry.rules.mode === "target" ? "Giá trị đích" : "Số lượng cộng thêm",
												value: entry.amount,
												min: entry.rules.min,
												step: entry.rules.step,
												max,
												disabled: buying || !ready || max < entry.rules.min,
												onChange: (amount) => onQuantity(entry.lineId, amount)
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-xs font-bold text-coin tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 14 }), entry.invalid ? "—" : formatNumber(entry.subtotal)]
									})]
								}),
								entry.invalid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									role: owned ? "status" : "alert",
									className: `mt-2 flex items-start gap-1.5 text-[11px] ${owned ? "text-ok" : "text-bad"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvalidIcon, {
										size: 14,
										className: "shrink-0"
									}), entry.purchaseStatus?.message ?? entry.invalid]
								})
							]
						}, entry.lineId);
					})
				}),
				pager
			]
		})
	});
}
// src/features/shop/CategoryNav.jsx
function CategoryButton({ id, name, svg, count, active, featured, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-current": active ? "page" : void 0,
		onClick: () => {
			onSelect(id);
			if (window.scrollY > 0) window.scrollTo({
				top: 0,
				behavior: "auto"
			});
		},
		className: `ui-nav-item min-h-10 relative w-auto max-w-full shrink-0 justify-start text-left md:w-full ${active && featured ? "border-coin/30! bg-coin/10! text-coin!" : ""}`,
		children: [
			featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogIcon, {
				svg,
				size: 17,
				className: active ? "text-lime" : ""
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap md:min-w-0 md:flex-1 md:truncate",
				children: name
			}),
			count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `rounded-md px-1.5 text-[10px] tabular-nums ${active ? "bg-bg/60" : "bg-raise"} ${count === 0 ? "opacity-50" : ""}`,
				children: formatNumber(count)
			})
		]
	});
}
function CategoryNav({ tabs, tabId, hits, onSelect }) {
	const nav = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const element = nav.current;
		const selected = element?.querySelector("[aria-current=\"page\"]");
		if (!element || !selected || !window.matchMedia("(max-width: 767px)").matches) return;
		element.scrollLeft += selected.getBoundingClientRect().left - element.getBoundingClientRect().left - (element.clientWidth - selected.clientWidth) / 2;
	}, [tabId, tabs]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "sticky top-(--app-header-h) z-20 min-w-0 border-b border-line bg-bg/95 backdrop-blur-xl md:top-[calc(var(--app-header-h)+1rem)] md:max-h-[calc(100dvh-var(--app-header-h)-2rem)] md:self-start md:overflow-y-auto md:border-0 md:bg-transparent md:backdrop-blur-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "hidden px-3 pb-2 text-[11px] font-bold tracking-wider text-mute uppercase md:block",
			children: "Danh mục"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			ref: nav,
			"aria-label": "Danh mục cửa hàng",
			className: "ui-category-nav no-scrollbar flex w-full min-w-0 max-w-full gap-1 overflow-x-auto overscroll-x-contain px-3 py-2 md:flex-col md:overflow-visible md:p-0",
			children: [
				tabs ? tabs.map(({ id, name, icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryButton, {
					id,
					name,
					svg: icon,
					count: hits[id],
					active: tabId === id,
					onSelect
				}, id)) : Array.from({ length: 19 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-hidden": "true",
					className: "ui-nav-item flex h-10 w-27 max-w-full shrink-0 items-center gap-2 md:w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-4.25 shrink-0 rounded-sm" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 min-w-0 flex-1" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-6 shrink-0 rounded-md" })
					]
				}, i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "mx-1 w-px shrink-0 bg-line md:mx-0 md:my-2 md:h-px md:w-auto"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryButton, {
					id: TOPUP,
					name: "Mua xu",
					active: tabId === TOPUP,
					featured: true,
					onSelect
				})
			]
		})]
	});
}
// src/features/shop/EmptyProducts.jsx
function EmptyProducts({ searching, tabs = [], hits = {}, onSelect }) {
	const elsewhere = searching ? tabs.filter((tab) => hits[tab.id] > 0) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ui-card flex min-h-56 flex-col items-center justify-center gap-3 p-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-12 place-items-center rounded-2xl bg-raise text-mute",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconPackageOff, {
					size: 28,
					stroke: 1.5
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xs text-xs leading-relaxed text-mute",
				children: searching ? "Không có vật phẩm khớp với tìm kiếm trong danh mục này." : "Danh mục hiện chưa có vật phẩm."
			}),
			elsewhere.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex max-w-full flex-wrap justify-center gap-2",
				children: elsewhere.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => onSelect(tab.id),
					children: [
						tab.name,
						" · ",
						hits[tab.id]
					]
				}, tab.id))
			})
		]
	});
}
// src/features/shop/ProductItem.jsx
function ProductItem({ p, poor, cartQuantity = 0, onBuy, maxQuantity = 100, now = Date.now() }) {
	const status = nodePurchaseStatus(p, maxQuantity, now);
	const available = status.kind === "available";
	const grouped = hasOptions(p);
	const owned = ownedLabel(p);
	const info = available && !grouped ? inspectPath([p], maxQuantity, now) : null;
	const priceUnit = priceUnitLabel(info?.rules, info?.display?.unit);
	let StatusIcon = IconLock;
	if (status.kind === "owned") StatusIcon = IconCheck;
	else if (["upcoming", "ended"].includes(status.kind)) StatusIcon = IconClock;
	const ActionIcon = grouped ? IconChevronRight : available ? IconPlus : StatusIcon;
	const name = p.name || p.key;
	const reason = !available && status.kind === "conditions" ? status.message : "";
	const paths = grouped ? leafPaths(p) : [];
	const availableCount = grouped ? paths.filter((path) => !inspectPath(path, maxQuantity, now).error).length : 0;
	const tile = !p.image && grouped ? {
		...p,
		image: paths.find((path) => path.at(-1)?.image)?.at(-1)?.image
	} : p;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		className: "min-w-0 h-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onBuy,
			title: name,
			className: "ui-panel ui-product group flex h-full min-h-36 w-full min-w-0 cursor-pointer flex-col gap-3 p-3.5 text-left transition-colors hover:border-mute/70 hover:bg-raise focus-visible:outline-2 focus-visible:outline-lime",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex min-w-0 flex-1 items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p: tile }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "line-clamp-2 wrap-break-word text-sm font-bold leading-snug",
							children: name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block truncate font-mono text-[10px] text-mute",
							children: p.key
						}),
						typeof p.description === "string" && p.description.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block line-clamp-1 text-[11px] text-mute",
							children: p.description
						}),
						grouped && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block text-[11px] text-mute",
							children: [
								formatNumber(paths.length),
								" lựa chọn · ",
								formatNumber(availableCount),
								" có thể mua"
							]
						}),
						reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block line-clamp-2 text-[11px] leading-relaxed text-bad",
							children: reason
						}),
						owned && !(status.kind === "owned" && p.owned === true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block break-words text-[11px] text-mute",
							children: [owned, typeof p.owned === "number" && p.unit ? ` ${p.unit}` : ""]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex w-full min-w-0 items-center justify-between gap-2 border-t border-line/70 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex min-w-0 flex-wrap items-center gap-1.5",
					children: [!available ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						title: status.message,
						className: `flex items-center gap-1 text-xs font-semibold ${status.kind === "owned" ? "text-ok" : "text-mute"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusIcon, {
							size: 14,
							className: "shrink-0"
						}), status.label]
					}) : grouped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-mute",
						children: nodeType(p) === "multiple" ? "Chọn nhiều loại" : "Chọn một loại"
					}) : hasValidPrice(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `flex min-w-0 flex-wrap items-center gap-1 text-xs font-bold tabular-nums ${poor ? "text-mute" : "text-coin"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 15 }), formatNumber(p.price)]
						}), priceUnit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] font-medium text-mute",
							children: ["/ ", priceUnit]
						})]
					}), cartQuantity > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						Icon: IconShoppingCart,
						tone: "accent",
						children: [formatNumber(cartQuantity), " trong giỏ"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "grid size-9 shrink-0 place-items-center rounded-lg bg-raise text-mute group-hover:bg-line group-hover:text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionIcon, { size: 16 })
				})]
			})]
		})
	});
}
// src/features/shop/ShopToolbar.jsx
function ShopToolbarLayout({ title, description, search, filter, pager, reload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-4 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [title, description]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "group",
			"aria-label": "Công cụ cửa hàng",
			className: "ui-toolbar ui-panel grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-2.5 lg:flex lg:flex-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0 lg:flex-[1_1_10rem]",
					children: search
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-span-2 row-start-2 min-w-0 lg:flex-[0_1_10rem]",
					children: filter
				}),
				pager && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-span-2 min-w-0 lg:flex-[0_0_auto]",
					children: pager
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-start-2 row-start-1 justify-self-end lg:shrink-0",
					children: reload
				})
			]
		})]
	});
}
function ShopToolbarSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbarLayout, {
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-7 w-40 max-w-full" }),
		description: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 flex h-4 items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-2.5 w-48 max-w-full" })
		}),
		search: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-11 w-full rounded-lg" }),
		filter: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-11 w-full rounded-lg" }),
		pager: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PagerSkeleton, {}),
		reload: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-11 rounded-lg" })
	});
}
function ShopToolbar({ title, count, totalCount = count, ownedCount, query, onQuery, filter, onFilter, pager, loading, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbarLayout, {
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "ui-heading",
			children: title || "Cửa hàng"
		}),
		description: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "ui-description mt-1 tabular-nums",
			children: [
				query.trim() || filter !== "all" ? `${formatNumber(count)} / ${formatNumber(totalCount)} kết quả` : `${formatNumber(totalCount)} vật phẩm / nhóm`,
				" · ",
				formatNumber(ownedCount),
				" có sở hữu"
			]
		}),
		search: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
			label: "Tìm vật phẩm",
			placeholder: "Tìm theo tên hoặc mã…",
			value: query,
			onChange: onQuery,
			className: "w-full"
		}),
		filter: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
			label: "Lọc vật phẩm",
			value: filter,
			onChange: onFilter,
			className: "w-full",
			children: SHOP_FILTER_OPTIONS.map(({ value, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value,
				children: label
			}, value))
		}),
		pager,
		reload: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			className: "size-11! min-h-11! p-0!",
			onClick: onReload,
			requestAction: true,
			disabled: loading,
			"aria-label": "Tải lại cửa hàng",
			title: "Tải lại dữ liệu cửa hàng",
			children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconRefresh, { size: 17 })
		})
	});
}
// src/features/shop/ShopSkeleton.jsx
function ShopSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-busy": "true",
		"aria-label": "Đang tải cửa hàng",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbarSkeleton, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-52 max-w-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-64 max-w-full" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-9 w-40" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]",
				children: Array.from({ length: 10 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "ui-panel ui-product flex h-full min-h-36 flex-col gap-3 p-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-12 shrink-0 rounded-xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-4/5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-1/2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-2/3" })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-line/70 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-24" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-9" })]
					})]
				}, index))
			})
		]
	});
}
// src/features/shop/GuideVideoDialog.jsx
function GuideVideoDialog({ open, src, title = "Hướng dẫn", onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		title,
		onClose,
		children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			src,
			controls: true,
			autoPlay: true,
			playsInline: true,
			className: "max-h-[70dvh] w-full rounded-xl bg-black object-contain"
		})
	});
}
// src/features/shop/PurchaseDoneDialog.jsx
var LOCK_SECONDS = 20;
var VIDEO_URL = `/animalrestaurantshop/videos/done.mp4`;
function PurchaseContent({ onClose }) {
	const [deadline] = (0, import_react.useState)(() => Date.now() + LOCK_SECONDS * 1e3);
	const [left, setLeft] = (0, import_react.useState)(LOCK_SECONDS);
	const [videoFailed, setVideoFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const update = () => setLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1e3)));
		const timer = setInterval(update, 250);
		document.addEventListener("visibilitychange", update);
		return () => {
			clearInterval(timer);
			document.removeEventListener("visibilitychange", update);
		};
	}, [deadline]);
	const locked = left > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open: true,
		title: "Mua thành công",
		closeDisabled: locked,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-xl bg-bg p-3 text-xs text-mute",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCircleCheck, {
					size: 18,
					className: "mt-0.5 shrink-0 text-ok"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-fg",
					children: "Đã mua vật phẩm thành công"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: "Vui lòng tải lại dữ liệu trò chơi để vật phẩm được khả dụng."
				})] })]
			}),
			!videoFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: VIDEO_URL,
				controls: true,
				autoPlay: true,
				playsInline: true,
				onError: () => setVideoFailed(true),
				className: "max-h-[60dvh] w-full rounded-xl bg-black object-contain"
			}),
			videoFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-mute",
				children: "Không tải được video. Bạn vẫn có thể đóng cửa sổ sau thời gian chờ."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				block: true,
				disabled: locked,
				onClick: onClose,
				children: locked ? `Đóng (${left}s)` : "Đóng"
			})
		]
	});
}
function PurchaseDoneDialog({ open, onClose }) {
	return open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseContent, { onClose }) : null;
}
// src/features/shop/Shop.jsx
var START_VIDEO = `/animalrestaurantshop/videos/start.mp4`;
var EMPTY = [];
var quantityId = (category, key) => JSON.stringify([category, key]);
function Shop({ user, onUser, shop, cartState, onReload, onRefresh, onPurchase }) {
	const navigate = useNavigate();
	const requestPending = useRequestPending();
	const { section } = useParams();
	const { cart, setCart, buying, setBuying, uncertain, setUncertain } = cartState;
	const tabs = shop.tabs || EMPTY;
	const tabId = section || tabs[0]?.id || null;
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [now, setNow] = (0, import_react.useState)(Date.now);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [cartOpen, setCartOpen] = (0, import_react.useState)(false);
	const [guide, setGuide] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const mounted = (0, import_react.useRef)(false);
	const maxQuantity = isAdmin(user) ? ADMIN_MAX_QTY : 100;
	const selectTab = (next) => navigate(`/shop/${encodeURIComponent(next)}`);
	(0, import_react.useEffect)(() => {
		mounted.current = true;
		const refreshClock = () => setNow(Date.now());
		const interval = window.setInterval(refreshClock, 3e4);
		window.addEventListener("focus", refreshClock);
		document.addEventListener("visibilitychange", refreshClock);
		return () => {
			mounted.current = false;
			window.clearInterval(interval);
			window.removeEventListener("focus", refreshClock);
			document.removeEventListener("visibilitychange", refreshClock);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!tabs.length || section === "topup") return;
		if (!section || !tabs.some((tab) => tab.id === section)) navigate(`/shop/${encodeURIComponent(tabs[0].id)}`, { replace: true });
	}, [
		tabs,
		section,
		navigate
	]);
	const topup = tabId === TOPUP;
	const current = tabs.find((tab) => tab.id === tabId);
	const editingCategory = tabs.find((tab) => tab.id === editing?.category?.id);
	const editingItem = editingCategory?.products.find((product) => product.key === editing?.item?.key);
	(0, import_react.useEffect)(() => {
		if (editing && shop.tabs && !editingItem) setEditing(null);
	}, [
		editing,
		editingItem,
		shop.tabs
	]);
	const needle = searchText(query);
	const entries = (0, import_react.useMemo)(() => resolveCart(cart, shop.tabs, maxQuantity, now), [
		cart,
		shop.tabs,
		maxQuantity,
		now
	]);
	const total = cartTotal(entries);
	const quantities = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const entry of entries) {
			const id = quantityId(entry.category, entry.key);
			map.set(id, (map.get(id) || 0) + entry.purchased);
		}
		return map;
	}, [entries]);
	const filtered = (0, import_react.useMemo)(() => new Map(tabs.map((tab) => [tab.id, tab.products.filter((product) => matches(product, needle) && matchesShopFilter(product, filter, {
		cart,
		category: tab.id,
		accountLimit: maxQuantity,
		now
	}))])), [
		tabs,
		needle,
		filter,
		cart,
		maxQuantity,
		now
	]);
	const products = filtered.get(tabId) || EMPTY;
	const hits = (0, import_react.useMemo)(() => Object.fromEntries([...filtered].map(([id, nodes]) => [id, nodes.length])), [filtered]);
	const { rows: productRows, pager: productPager } = usePaginatedData(products, JSON.stringify([
		tabId,
		needle,
		filter
	]));
	const categoryProducts = current?.products || EMPTY;
	const ownedCount = (0, import_react.useMemo)(() => categoryProducts.filter((product) => ownershipStatus(product) === true).length, [categoryProducts]);
	const eligible = (0, import_react.useMemo)(() => categoryProducts.filter((node) => isAvailable(node, maxQuantity, now)), [
		categoryProducts,
		now,
		maxQuantity
	]);
	const addedKeys = (0, import_react.useMemo)(() => new Set(cart.filter((line) => line.category === tabId).map((line) => line.key)), [cart, tabId]);
	const categoryAdded = eligible.filter((node) => addedKeys.has(node.key)).length;
	const categoryLines = cart.filter((line) => line.category === tabId).length;
	const catalogReady = shop.ready === true && !shop.loading && !shop.error && Array.isArray(shop.tabs);
	const cartReady = catalogReady && !uncertain;
	const validBalance = Number.isSafeInteger(user.coins) && user.coins >= 0;
	const canPurchase = cartReady && entries.length > 0 && entries.length <= 5e3 && entries.every((entry) => !entry.invalid) && Number.isSafeInteger(total) && validBalance && total <= user.coins && cartPayload(entries).length <= 5e3 && new TextEncoder().encode(JSON.stringify({ items: cartPayload(entries) })).byteLength <= 1048576 && !requestPending;
	const addToCart = (selection, replaceLineId = null) => {
		if (buying || !catalogReady) return;
		try {
			const baseline = replaceLineId ? cart.filter((entry) => cartLineId(entry) !== replaceLineId) : cart;
			const lines = Array.isArray(selection) ? selection : [selection];
			const next = putManyInCart(baseline, lines, shop.tabs, maxQuantity, Date.now());
			if (replaceLineId && lines.length === 1) {
				const original = cart.findIndex((entry) => cartLineId(entry) === replaceLineId);
				const replacement = next.findIndex((entry) => cartLineId(entry) === cartLineId(lines[0]));
				if (original >= 0 && replacement >= 0 && original !== replacement) {
					const [updated] = next.splice(replacement, 1);
					next.splice(Math.min(original, next.length), 0, updated);
				}
			}
			setCart(next);
			setEditing(null);
			if (editing?.line) setCartOpen(true);
			toast("Đã cập nhật giỏ hàng");
		} catch (error) {
			toastError(error);
		}
	};
	const addAllCategory = () => {
		if (!current || !catalogReady || buying || !eligible.length) return;
		try {
			const plan = planCategoryCart(cart, current.id, categoryProducts, shop.tabs, maxQuantity, Date.now());
			setCart(plan.cart);
			const changes = plan.added + plan.updated;
			toast(changes ? `Đã thêm ${plan.added}, cập nhật tối đa ${plan.updated} dòng${plan.skipped ? ` · Bỏ qua ${plan.skipped} do giới hạn` : ""}` : "Các lựa chọn hợp lệ đã đạt mức tối đa", changes ? "ok" : "info");
		} catch (error) {
			toastError(error);
		}
	};
	const clearCategory = () => {
		if (buying || !current) return;
		setCart(removeCategoryFromCart(cart, current.id));
		toast("Đã xóa vật phẩm thuộc danh mục khỏi giỏ");
	};
	const removeFromCart = (id) => {
		if (buying) return;
		const next = cart.filter((entry) => cartLineId(entry) !== id);
		setCart(next);
	};
	const clearCart = () => {
		if (buying) return;
		setCart([]);
	};
	const updateAmount = (id, amount) => {
		if (buying) return;
		const line = cart.find((entry) => cartLineId(entry) === id);
		if (!line || !catalogReady) return;
		try {
			setCart(putManyInCart(cart, [{
				...line,
				amount
			}], shop.tabs, maxQuantity, Date.now()));
		} catch (error) {
			toastError(error);
		}
	};
	const editEntry = (entry) => {
		const category = tabs.find((tab) => tab.id === entry.category);
		if (buying || !category || !entry.node) return;
		setEditing({
			item: entry.node,
			category,
			line: entry
		});
	};
	const reconcile = async () => {
		if (buying || getPendingRequestCount() > 0) return;
		if (!await onReload?.()) return;
		if (!await onRefresh?.({ coin: true })) return;
		setUncertain(false);
		toast("Đã cập nhật dữ liệu. Kiểm tra vật phẩm và số xu trước khi đặt đơn mới.", "info");
	};
	const purchase = async () => {
		if (!canPurchase || buying || getPendingRequestCount() > 0) return;
		const fresh = resolveCart(cart, shop.tabs, maxQuantity, Date.now());
		const payload = cartPayload(fresh);
		const freshTotal = cartTotal(fresh);
		if (fresh.some((entry) => entry.invalid) || !Number.isSafeInteger(freshTotal) || freshTotal > user.coins || freshTotal !== total || payload.length > 5e3 || new TextEncoder().encode(JSON.stringify({ items: payload })).byteLength > 1048576) {
			setNow(Date.now());
			toast("Giỏ hàng đã thay đổi; hãy kiểm tra lại", "err");
			return;
		}
		setBuying(true);
		try {
			const response = await buy(payload);
			if (Number.isSafeInteger(response.coin) && response.coin >= 0) onUser({
				coin: response.coin,
				coins: response.coin
			});
			setCart([]);
			setUncertain(false);
			if (mounted.current) {
				setCartOpen(false);
				setDone(true);
			}
			toast(response.message || "Mua thành công");
			await onPurchase?.();
			if (!Number.isSafeInteger(response.coin)) await onRefresh?.({ coin: true });
		} catch (error) {
			if ([
				"NETWORK",
				"TIMEOUT",
				"INVALID_RESPONSE"
			].includes(error.code) || error.status >= 500) {
				setUncertain(true);
				toast("Chưa xác nhận được kết quả mua. Đối chiếu dữ liệu trò chơi và số dư trước khi mua lại.", "err");
			} else toastError(error);
		} finally {
			setBuying(false);
		}
	};
	const renderCatalogue = () => {
		if (shop.ready === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-[min(26rem,calc(100dvh-12rem))] items-center justify-center p-4 sm:p-8",
			role: "alert",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl border border-bad/40 bg-panel p-5 text-center sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold",
						children: "Cửa hàng chưa sẵn sàng"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mute",
						children: shop.readyMessage
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							onClick: () => setGuide(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconPlayerPlay, { size: 16 }), " Xem hướng dẫn"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							loading: shop.loading,
							requestAction: true,
							onClick: onReload,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconRefresh, { size: 16 }), " Kiểm tra lại"]
						})]
					})
				]
			})
		});
		if (shop.error && !shop.tabs) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorState, {
			message: shop.error,
			onRetry: onReload,
			loading: shop.loading
		});
		if (!shop.tabs) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopSkeleton, {});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbar, {
				title: current?.name,
				count: products.length,
				totalCount: categoryProducts.length,
				ownedCount,
				query,
				onQuery: setQuery,
				filter,
				onFilter: setFilter,
				pager: productPager,
				loading: shop.loading,
				onReload
			}),
			shop.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "mb-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-xs text-bad",
				children: ["Dữ liệu cũ đang được hiển thị. ", shop.error]
			}),
			uncertain && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "mb-3 space-y-2 rounded-xl border border-coin/30 bg-coin/10 p-3 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-coin font-bold",
						children: "Chưa xác nhận kết quả đơn hàng trước"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Hãy kiểm tra dữ liệu trong game và số dư trước khi tiếp tục. Không tự gửi lại đơn cũ." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						requestAction: true,
						variant: "ghost",
						size: "sm",
						disabled: buying,
						onClick: reconcile,
						children: "Đã đối chiếu · Tải lại"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold",
						children: [
							formatNumber(categoryAdded),
							" / ",
							formatNumber(eligible.length),
							" nhóm hoặc vật phẩm có thể mua đã có trong giỏ"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] text-mute",
						children: "Thêm tối đa toàn danh mục, kể cả lựa chọn single và multiple."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [categoryLines > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						className: "text-bad!",
						disabled: buying,
						onClick: clearCategory,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrash, { size: 15 }), " Xóa danh mục"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						disabled: !catalogReady || buying || !eligible.length,
						onClick: addAllCategory,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, { size: 15 }), " Thêm tất cả (tối đa)"]
					})]
				})]
			}),
			!products.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyProducts, {
				searching: !!needle || filter !== "all",
				tabs,
				hits,
				onSelect: selectTab
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid animate-fade gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]",
				"aria-busy": shop.loading,
				children: productRows.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductItem, {
					p: product,
					poor: validBalance && (minimumSubtotal(product, maxQuantity, now) ?? 0) > user.coins,
					cartQuantity: quantities.get(quantityId(current.id, product.key)) || 0,
					maxQuantity,
					now,
					onBuy: () => setEditing({
						item: product,
						category: current,
						line: null
					})
				}, product.key))
			}, tabId)
		] });
	};
	const showNav = shop.ready !== false || topup;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: showNav ? "md:grid md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[224px_minmax(0,1fr)] md:gap-6 md:px-6 md:py-6" : "md:px-6 md:py-6",
		children: [
			showNav && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryNav, {
				tabs: shop.tabs,
				tabId,
				hits,
				onSelect: selectTab
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: `app-screen min-w-0 md:p-0 ${cart.length ? "pb-28 md:pb-24" : ""}`,
				children: topup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopUp, {
					user,
					onPaid: onRefresh
				}) : renderCatalogue()
			}),
			cart.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-3 bottom-[calc(var(--app-bottom-nav-h)+.75rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md md:right-5 md:bottom-5 md:left-auto md:mx-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setCartOpen(true),
					className: "flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-lime/35 bg-panel px-3 py-3 text-left shadow-xl shadow-black/40 backdrop-blur-md transition hover:border-lime hover:bg-raise",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl bg-lime text-bg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, { size: 20 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-xs font-extrabold",
								children: [
									"Giỏ hàng · ",
									formatNumber(cart.length),
									" dòng"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 flex items-center gap-1 text-xs font-bold text-coin",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 13 }), catalogReady ? formatNumber(total) : "Chờ cập nhật"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 rounded-lg bg-lime px-2 py-2 text-[11px] font-extrabold text-bg",
							children: "Xem giỏ"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDialog, {
				open: cartOpen,
				tabs,
				entries,
				coins: user.coins,
				ready: cartReady,
				buying,
				uncertain,
				onReconcile: reconcile,
				requestPending,
				accountLimit: maxQuantity,
				onClose: () => setCartOpen(false),
				onQuantity: updateAmount,
				onEdit: editEntry,
				onRemove: removeFromCart,
				onClear: clearCart,
				onBuy: purchase,
				onTopUp: () => {
					setCartOpen(false);
					selectTab(TOPUP);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyDialog, {
				item: editingItem,
				category: editingCategory,
				tabs: shop.tabs,
				user,
				entries,
				editLine: editing?.line,
				maxQuantity,
				now,
				ready: catalogReady && !buying,
				onAdd: addToCart,
				onRemove: removeFromCart,
				onClose: () => setEditing(null),
				onTopUp: () => {
					setEditing(null);
					setCartOpen(false);
					selectTab(TOPUP);
				}
			}, JSON.stringify([
				editing?.category?.id,
				editing?.item?.key,
				editing?.line?.lineId
			])),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseDoneDialog, {
				open: done,
				onClose: () => setDone(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideVideoDialog, {
				open: guide,
				src: START_VIDEO,
				onClose: () => setGuide(false)
			})
		]
	});
}
export { Shop as default };
