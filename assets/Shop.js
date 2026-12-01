import { At as SearchInput, Ct as putInCart, Dt as validAmount, Et as subtotalFor, F as createTransaction, Ft as Skeleton, It as ErrorState, Jt as Field, Kt as toast, Lt as Spinner, Ot as Coin, Qt as IconX, R as ADMIN_MAX_QTY, St as purchasedQuantity, Tt as resolveCart, Vt as Select, Wt as Dialog, Xt as useRequestPending, Yt as Button, Zt as getPendingRequestCount, _t as nodePurchaseStatus, a as formatNumber, an as IconAlertTriangle, at as cartTotal, bt as pathKeys, cn as require_jsx_runtime, ct as effectiveDisplay, dn as useNavigate, dt as inspectPath, en as IconRefresh, et as isAdmin, fn as useParams, ft as isAvailable, gt as nodeOptions, hn as __toESM, ht as lineMaximum, in as IconChevronRight, it as cartPayload, lt as hasOptions, mn as require_react, mt as leafPaths, nt as cartCount, on as createReactComponent, ot as clampCartQuantity, pt as isDirectlyAvailable, qt as toastError, rn as IconCircleCheck, rt as cartLineId, sn as Badge, st as createCartLine, tt as addCategoryToCart, ut as hasValidPrice, vt as ownedLabel, wt as removeCategoryFromCart, xt as pathPurchaseStatus, yt as ownedValue, z as buy } from "./index.js";
import { t as IconTrash } from "./IconTrash.js";
import { n as IconPencil, t as usePaginatedData } from "./usePaginatedData.js";
import { a as IconClock, i as IconQrcode, t as PaymentDialog } from "./PaymentDialog.js";
import { n as hasPrice, r as matches, t as Tile } from "./Tile.js";
import { t as IconCheck } from "./IconCheck.js";
import { t as IconLock } from "./IconLock.js";
import { t as IconPlus } from "./IconPlus.js";
import { t as CatalogIcon } from "./CatalogIcon.js";
/**
* @license @tabler/icons-react v3.54.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconMinus = /* @__PURE__ */ createReactComponent("outline", "minus", "Minus", [["path", {
	"d": "M5 12l14 0",
	"key": "svg-0"
}]]);
/**
* @license @tabler/icons-react v3.54.0 - MIT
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
* @license @tabler/icons-react v3.54.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPlayerPlay = /* @__PURE__ */ createReactComponent("outline", "player-play", "PlayerPlay", [["path", {
	"d": "M7 4v16l13 -8l-13 -8",
	"key": "svg-0"
}]]);
/**
* @license @tabler/icons-react v3.54.0 - MIT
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "ui-card flex flex-col gap-5 p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs font-semibold text-mute",
					children: "Số dư hiện tại"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 flex items-center gap-2 text-3xl font-extrabold text-coin tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 28 }),
						" ",
						formatNumber(coins)
					]
				}),
				adding > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
	const amount = Number(coin) || 0;
	const pick = (value) => {
		setCoin(String(value));
		setError("");
	};
	const submit = async (event) => {
		event.preventDefault();
		if (!Number.isSafeInteger(amount) || amount < 20) {
			setError(`Tối thiểu 20 xu`);
			return;
		}
		setBusy(true);
		try {
			const response = await createTransaction(amount);
			setTransaction({
				code: response.code,
				qr: response.qr,
				coin: amount,
				amount: response.amount,
				status: "pending",
				expiredAt: response.expiredAt || response.transaction?.expiredAt || null
			});
			toast(response.message || "Đã tạo giao dịch", "info");
		} catch (requestError) {
			toastError(requestError);
			setError(requestError.message || "Không tạo được giao dịch");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid animate-fade gap-4 lg:grid-cols-[minmax(0,1fr)_300px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				noValidate: true,
				className: "ui-card min-w-0 space-y-5 p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "ui-heading",
						children: "Mua xu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ui-description mt-1",
						children: "Chọn số xu và thanh toán bằng mã QR ngân hàng."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 sm:grid-cols-6",
						role: "group",
						"aria-label": "Chọn nhanh số xu",
						children: PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => pick(preset),
							"aria-pressed": amount === preset,
							className: `flex min-h-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border text-sm font-bold tabular-nums transition-colors ${amount === preset ? "border-coin bg-coin/10 text-coin" : "border-line bg-bg text-fg hover:border-mute"}`,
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
						value: coin,
						onChange: (event) => pick(event.target.value.replace(/\D/g, "").slice(0, 9)),
						error,
						className: "[&_input]:font-bold [&_input]:tabular-nums"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						loading: busy,
						disabled: amount < 20,
						className: "min-h-12 w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconQrcode, { size: 18 }),
							" Tạo mã QR ",
							amount >= 20 && `· ${formatNumber(amount)} xu`
						]
					}),
					busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						className: "flex items-center gap-2 text-xs text-mute",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, { size: 14 }), " Đang tạo giao dịch…"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceAside, {
				coins: user.coins,
				adding: amount
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentDialog, {
				tx: transaction,
				onClose: () => setTransaction(null),
				onChange: setTransaction,
				onPaid: () => {
					setCoin("");
					onPaid?.();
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
	const locked = disabled || max < min;
	const change = (next) => {
		if (!locked) {
			const n = clampCartQuantity(next, max, min, step);
			setDraft(String(n));
			onChange(n);
		}
	};
	const buttonClass = "grid shrink-0 cursor-pointer place-items-center text-mute transition hover:bg-raise hover:text-fg disabled:cursor-not-allowed disabled:opacity-30";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-1.5 text-[11px] font-medium text-mute",
				children: [
					label,
					unit ? ` (${unit})` : "",
					" · Tối thiểu ",
					min.toLocaleString("vi-VN"),
					" · Bước ",
					step.toLocaleString("vi-VN"),
					" · Tối đa ",
					max.toLocaleString("vi-VN")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-stretch overflow-hidden rounded-lg border border-line bg-bg focus-within:border-lime ${compact ? "h-9" : "h-12"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Giảm số lượng",
						disabled: locked || value <= min,
						onClick: () => change(value - step),
						className: `${buttonClass} ${compact ? "w-9" : "w-12"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMinus, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						inputMode: "numeric",
						min,
						max,
						step,
						"aria-label": label,
						value: draft,
						disabled: locked,
						onChange: (e) => {
							setDraft(e.target.value);
							const n = Number(e.target.value);
							if (validAmount(n, {
								min,
								step,
								max
							})) onChange(n);
						},
						onBlur: () => change(draft),
						onKeyDown: (e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								if (validAmount(Number(draft), {
									min,
									step,
									max
								}) && Number(draft) === value) onEnter?.();
								else change(draft);
							}
						},
						className: "min-w-0 w-0 flex-1 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Tăng số lượng",
						disabled: locked || value >= max,
						onClick: () => change(value + step),
						className: `${buttonClass} ${compact ? "w-9" : "w-12"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconPlus, { size: 16 })
					})
				]
			}),
			!compact && max >= min && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4",
				children: [.../* @__PURE__ */ new Set([
					min,
					Math.min(max, min + step),
					Math.min(max, min + 4 * step),
					max
				])].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: locked,
					onClick: () => change(n),
					className: `min-h-8 rounded-lg border px-1 text-[11px] font-bold tabular-nums ${value === n ? "border-lime bg-lime text-bg" : "border-line bg-raise text-mute"}`,
					children: n.toLocaleString("vi-VN")
				}, n))
			})
		]
	});
}
// src/features/shop/ShopNodeSelector.jsx
function ShopNodeSelector({ node, path = [], onChange, ancestors = [], accountLimit, now }) {
	const options = nodeOptions(node);
	if (!options.length) return null;
	const selected = options.find((child) => child.key === path[0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-2 rounded-xl border border-line bg-bg p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "block text-xs font-bold",
				children: node.name || node.key
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: options.map((child) => {
					const status = nodePurchaseStatus(child, accountLimit, now, [...ancestors, node]);
					const active = selected === child;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": active,
						onClick: () => onChange([child.key, ...(leafPaths(child).find((p) => !inspectPath([
							...ancestors,
							node,
							...p
						], accountLimit, now).error) || leafPaths(child)[0] || []).slice(1).map((n) => n.key)]),
						className: `min-w-0 rounded-lg border p-2.5 text-left ${active ? "border-lime bg-lime/10" : "border-line bg-panel"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block wrap-break-word text-xs font-bold",
								children: child.name || child.key
							}),
							ownedLabel(child) && !(status.kind === "owned" && child.owned === true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 block wrap-break-word text-[11px] text-mute",
								children: [ownedLabel(child), typeof child.owned === "number" && child.unit ? ` ${child.unit}` : ""]
							}),
							status.kind !== "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `mt-1 block text-[10px] ${status.kind === "owned" ? "text-ok" : "text-mute"}`,
								children: status.label
							})
						]
					}, child.key);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopNodeSelector, {
				node: selected,
				path: path.slice(1),
				ancestors: [...ancestors, node],
				accountLimit,
				now,
				onChange: (next) => onChange([selected.key, ...next])
			})
		]
	});
}
// src/features/shop/BuyDialog.jsx
function BuyDialog({ item, category, tabs, user, entries = [], editLine, maxQuantity = 100, now = Date.now(), onAdd, onRemove, onClose, onTopUp }) {
	const getPath = () => editLine?.path ?? pathKeys(leafPaths(item).find((p) => !inspectPath(p, maxQuantity, now).error) || leafPaths(item)[0] || []).slice(1);
	const [path, setPath] = (0, import_react.useState)(getPath);
	const selected = leafPaths(item).find((p) => JSON.stringify(pathKeys(p).slice(1)) === JSON.stringify(path)) || [];
	const info = inspectPath(selected, maxQuantity, now);
	const status = pathPurchaseStatus(selected, maxQuantity, now, info);
	const existing = entries.find((e) => e.category === category?.id && e.key === item?.key && JSON.stringify(e.path) === JSON.stringify(path));
	const [amount, setAmount] = (0, import_react.useState)(() => editLine?.amount ?? existing?.amount ?? info.rules?.min ?? 1);
	const baseline = entries.filter((e) => e.lineId !== editLine?.lineId).map((e) => createCartLine(e.category, e.key, e.amount, e.path));
	const line = createCartLine(category?.id, item?.key, amount, path);
	let next = null, error = info.error || "", total = 0, max = info.rules?.max ?? 0;
	if (!error) try {
		const minimum = createCartLine(category.id, item.key, info.rules.min, path);
		const initial = resolveCart(putInCart(baseline, minimum, tabs, maxQuantity, now), tabs, maxQuantity, now);
		const current = initial.find((e) => e.lineId === cartLineId(minimum));
		max = lineMaximum(current, initial);
		if (!validAmount(amount, {
			...info.rules,
			max
		})) throw new Error("Số lượng không hợp lệ");
		next = putInCart(baseline, line, tabs, maxQuantity, now);
		total = cartTotal(resolveCart(next, tabs, maxQuantity, now));
	} catch (e) {
		error = e.message;
	}
	const display = effectiveDisplay(selected.length ? selected : item ? [item] : []);
	const rules = info.rules;
	const unavailable = status.kind !== "available";
	const owned = status.kind === "owned";
	const errorMessage = unavailable ? status.message : error;
	let buttonLabel = existing || editLine ? "Cập nhật giỏ" : "Thêm vào giỏ";
	let BuyIcon = IconShoppingCart;
	if (error) BuyIcon = IconLock;
	if (owned) BuyIcon = IconCheck;
	if (unavailable) buttonLabel = status.label;
	const target = rules?.mode === "target";
	const delta = rules && validAmount(amount, rules) ? purchasedQuantity(rules, amount) : null;
	const subtotal = subtotalFor(info, amount);
	const conditions = selected.flatMap((n) => n.conditions || []);
	const shortage = Math.max(0, total - (user?.coins ?? 0));
	const changePath = (nextPath) => {
		const p = leafPaths(item).find((p) => JSON.stringify(pathKeys(p).slice(1)) === JSON.stringify(nextPath)) || [];
		const old = entries.find((e) => e.category === category.id && e.key === item.key && JSON.stringify(e.path) === JSON.stringify(nextPath));
		setPath(nextPath);
		setAmount(old?.amount ?? inspectPath(p, maxQuantity, now).rules?.min ?? 1);
	};
	const add = () => {
		if (next && !error) onAdd(line, editLine?.lineId ?? null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!item,
		title: editLine ? "Sửa vật phẩm trong giỏ" : "Chi tiết vật phẩm",
		onClose,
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
							ownedLabel(item) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-mute",
								children: [ownedLabel(item), typeof item.owned === "number" && item.unit ? ` ${item.unit}` : ""]
							}),
							display.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-mute",
								children: display.description
							})
						]
					})]
				}),
				hasOptions(item) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopNodeSelector, {
					node: item,
					path,
					onChange: changePath,
					accountLimit: maxQuantity,
					now
				}),
				selected.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-mute",
					children: selected.slice(1).map((n) => n.name || n.key).join(" · ")
				}),
				conditions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 rounded-xl border border-line bg-bg p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold",
						children: "Điều kiện mua"
					}), conditions.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-start gap-2 text-[11px]",
						children: [c.met ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheck, {
							size: 15,
							className: "shrink-0 text-ok"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconX, {
							size: 15,
							className: "shrink-0 text-bad"
						}), c.name]
					}, i))]
				}),
				selected.filter((n) => n.startTime != null || n.endTime != null).map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px] text-mute",
					children: [
						n.name || n.key,
						n.startTime != null && ` · Từ ${new Date(n.startTime).toLocaleString("vi-VN")}`,
						n.endTime != null && ` · Đến ${new Date(n.endTime).toLocaleString("vi-VN")}`
					]
				}, i)),
				target && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line bg-bg p-3 text-xs space-y-1",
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
				rules?.quantity && max >= rules.min ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuantityPicker, {
					label: target ? "Giá trị đích" : "Số lượng cộng thêm",
					value: amount,
					min: rules.min,
					step: rules.step,
					max,
					unit: display.unit,
					onChange: (n) => setAmount(clampCartQuantity(n, max, rules.min, rules.step)),
					onEnter: add
				}) : null,
				selected.some((n) => n.limit != null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-mute",
					children: ["Giới hạn mua: ", Math.min(...selected.map((n) => n.limit ?? 1e400)).toLocaleString("vi-VN")]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: owned ? "status" : "alert",
					className: `rounded-lg border p-3 text-xs ${owned ? "border-ok/30 bg-ok/10 text-ok" : "border-bad/40 bg-bad/10 text-bad"}`,
					children: errorMessage
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 rounded-xl border border-line bg-bg p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Đơn giá", rules?.fixed ? " / lần mua" : target ? " / đơn vị tăng thêm" : display.unit ? ` / ${display.unit}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 font-bold text-coin",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 14 }), info.price == null ? "—" : formatNumber(info.price)]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-line pt-2",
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
						onClick: () => {
							onRemove((editLine || existing).lineId);
							onClose();
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrash, { size: 15 }), " Xóa khỏi giỏ"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: !next || !!error,
						onClick: add,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyIcon, { size: 16 }), buttonLabel]
					})]
				})
			]
		})
	});
}
// src/features/shop/CartDialog.jsx
function CartDialog({ open, entries, coins, ready, buying, requestPending = false, accountLimit = 100, onClose, onQuantity, onEdit, onRemove, onClear, onBuy, onTopUp }) {
	const total = cartTotal(entries);
	const shortage = Math.max(0, total - Number(coins || 0));
	const invalid = entries.filter((entry) => entry.invalid);
	const canBuy = entries.length > 0 && ready && !buying && !requestPending && invalid.length === 0 && shortage === 0 && Number.isSafeInteger(total) && entries.length <= 5e3;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		title: "Giỏ hàng",
		onClose: () => !buying && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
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
				entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 rounded-xl border border-dashed border-line py-8 text-center text-xs text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, {
						size: 30,
						stroke: 1.5
					}), " Chưa có vật phẩm nào trong giỏ."]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-[55dvh] space-y-2 overflow-y-auto overscroll-contain pr-1",
					children: entries.map((entry) => {
						const max = lineMaximum(entry, entries, accountLimit);
						const owned = entry.purchaseStatus?.kind === "owned";
						const InvalidIcon = owned ? IconCheck : IconAlertTriangle;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `rounded-xl border bg-bg p-3 ${owned ? "border-ok/30" : entry.invalid ? "border-bad/40" : "border-line"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p: entry.node }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate text-[10px] text-mute",
													children: entry.category
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "line-clamp-2 text-xs font-bold",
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
													className: "mt-1 text-[11px] text-mute",
													children: entry.labels.join(" · ")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 flex items-center gap-1 text-[11px] text-coin",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 13 }),
														" ",
														formatNumber(entry.unitPrice),
														" xu / ",
														entry.rules?.fixed ? "lần mua" : entry.display?.unit || "đơn vị"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Xóa ${entry.node?.name || entry.key} khỏi giỏ`,
											disabled: buying,
											onClick: () => onRemove(entry.lineId),
											className: "grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-bad/10 hover:text-bad disabled:opacity-50",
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
												disabled: buying || max < entry.rules.min,
												onChange: (amount) => onQuantity(entry.lineId, amount)
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-xs font-bold text-coin tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 14 }),
											" ",
											formatNumber(entry.subtotal)
										]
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
				entries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "space-y-2 rounded-xl border border-line bg-bg p-3.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-mute",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Số dư hiện tại" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatNumber(coins) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-mute",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Sau khi mua" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: shortage ? "text-bad" : "",
									children: shortage ? `Thiếu ${formatNumber(shortage)}` : formatNumber(coins - total)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-t border-line pt-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-extrabold",
									children: "Tổng thanh toán"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "flex items-center gap-1 text-lg font-extrabold text-coin",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 18 }),
										" ",
										formatNumber(total)
									]
								})]
							})
						]
					}),
					invalid.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-start gap-2 text-[11px] text-bad",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconAlertTriangle, { size: 16 }),
							" ",
							invalid.length,
							" dòng không hợp lệ. Hãy chỉnh sửa hoặc xóa chúng trước khi mua."
						]
					}),
					shortage > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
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
				] })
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
		className: `ui-nav-item relative w-auto max-w-full shrink-0 justify-start text-left md:w-full ${active && featured ? "border-coin/30! bg-coin/10! text-coin!" : ""}`,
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "sticky top-(--app-header-h) z-20 min-w-0 border-b border-line bg-bg/95 backdrop-blur-xl md:top-[calc(var(--app-header-h)+1rem)] md:max-h-[calc(100dvh-var(--app-header-h)-2rem)] md:self-start md:overflow-y-auto md:border-0 md:bg-transparent md:backdrop-blur-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "hidden px-3 pb-2 text-[11px] font-bold tracking-wider text-mute uppercase md:block",
			children: "Danh mục"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Danh mục cửa hàng",
			className: "no-scrollbar flex w-full min-w-0 max-w-full gap-1 overflow-x-auto overscroll-x-contain px-3 py-2 md:flex-col md:overflow-visible md:p-0",
			children: [
				tabs ? tabs.map(({ id, name, icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryButton, {
					id,
					name,
					svg: icon,
					count: hits[id],
					active: tabId === id,
					onSelect
				}, id)) : Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-hidden": "true",
					className: "ui-nav-item flex h-9 w-27 max-w-full shrink-0 items-center gap-2 md:w-full",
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
	let StatusIcon = IconLock;
	if (status.kind === "owned") StatusIcon = IconCheck;
	else if (["upcoming", "ended"].includes(status.kind)) StatusIcon = IconClock;
	let ActionIcon = StatusIcon;
	if (grouped) ActionIcon = IconChevronRight;
	else if (available) ActionIcon = IconPlus;
	let summary = null;
	if (!available) summary = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title: status.message,
		className: `flex max-w-28 items-center gap-1 text-right text-[10px] font-semibold ${status.kind === "owned" ? "text-ok" : "text-mute"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusIcon, {
			size: 14,
			className: "shrink-0"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "wrap-break-word",
			children: status.label
		})]
	});
	else if (cartQuantity > 0) summary = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		Icon: IconShoppingCart,
		tone: "accent",
		children: [formatNumber(cartQuantity), " trong giỏ"]
	});
	else if (grouped) summary = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-[11px] font-semibold text-mute",
		children: "Chọn loại"
	});
	else if (hasValidPrice(p)) summary = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `flex items-center gap-1 text-xs font-extrabold tabular-nums ${poor ? "text-mute" : "text-coin"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 15 }),
			" ",
			formatNumber(p.price)
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onBuy,
		className: "ui-panel group flex min-h-20 w-full cursor-pointer items-center gap-3 p-3 text-left transition-colors hover:border-mute/70 hover:bg-raise focus-visible:outline-2 focus-visible:outline-lime",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { p }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "line-clamp-2 text-[13px] leading-snug font-bold",
						children: p.name || p.key
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block truncate font-mono text-[10px] text-mute",
						children: p.key
					}),
					p.description?.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block line-clamp-2 text-[11px] text-mute",
						children: p.description
					}),
					owned && !(status.kind === "owned" && p.owned === true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block truncate text-[11px] text-mute",
						children: [owned, typeof p.owned === "number" && p.unit ? ` ${p.unit}` : ""]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex shrink-0 flex-col items-end gap-1.5",
				children: [summary, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					className: "grid size-7 place-items-center rounded-lg bg-raise text-mute transition-colors group-hover:bg-line group-hover:text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionIcon, { size: 16 })
				})]
			})
		]
	}) });
}
// src/features/shop/ShopToolbar.jsx
function ShopToolbarLayout({ title, description, search, filter, pager, reload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-4 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [title, description]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "group",
			"aria-label": "Công cụ cửa hàng",
			className: "flex min-w-0 flex-wrap items-center gap-2 xl:flex-nowrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-40 flex-[1_1_14rem]",
					children: search
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-38 flex-[1_1_9.5rem] sm:max-w-44 xl:flex-none",
					children: filter
				}),
				pager && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-58 flex-[1_1_14.5rem] xl:ml-auto xl:flex-none",
					children: pager
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0",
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
		search: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-full rounded-lg" }),
		filter: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-full rounded-lg" }),
		pager: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-10 items-center justify-between gap-2 xl:justify-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-18 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-8" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-12" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-8" })
				]
			})]
		}),
		reload: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-10 rounded-lg" })
	});
}
function ShopToolbar({ title, count, ownedCount, query, onQuery, filter, onFilter, pager, loading, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbarLayout, {
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "ui-heading",
			children: title || "Cửa hàng"
		}),
		description: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "ui-description mt-1 tabular-nums",
			children: [
				query.trim() ? `${formatNumber(count)} kết quả cho “${query.trim()}”` : `${formatNumber(count)} vật phẩm`,
				" · ",
				formatNumber(ownedCount),
				" đã sở hữu"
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
			className: "size-10! min-h-10! max-h-10! min-w-10! max-w-10! p-0!",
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
function ProductItemSkeleton({ index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "ui-panel flex min-h-20 w-full items-center gap-3 p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-12 shrink-0 rounded-xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: `h-3.5 ${index % 3 === 0 ? "w-3/4" : "w-4/5"}` }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-2.5 w-1/2" }),
						index % 3 === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-2.5 w-1/3" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-col items-end gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-14 rounded-md" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-7 rounded-lg" })]
				})
			]
		})
	});
}
function ShopSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-busy": "true",
		"aria-label": "Đang tải cửa hàng",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbarSkeleton, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-52 max-w-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-36 rounded-lg" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-2 sm:grid-cols-2 xl:grid-cols-3",
				children: Array.from({ length: 10 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductItemSkeleton, { index }, index))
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
function PurchaseDoneDialog({ open, onClose }) {
	const [left, setLeft] = (0, import_react.useState)(LOCK_SECONDS);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setLeft(LOCK_SECONDS);
		const timer = setInterval(() => {
			setLeft((n) => Math.max(0, n - 1));
		}, 1e3);
		return () => clearInterval(timer);
	}, [open]);
	const locked = left > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		title: "Mua thành công",
		onClose: () => !locked && onClose(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-xl bg-bg p-3 text-xs text-mute",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCircleCheck, {
					size: 18,
					className: "mt-0.5 shrink-0 text-ok"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "whitespace-pre-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
						className: "text-fg",
						children: "Đã mua vật phẩm thành công"
					}), "Vui lòng tải lại dữ liệu trò chơi của bạn để vật phẩm được khả dụng."]
				})]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: VIDEO_URL,
				controls: true,
				autoPlay: true,
				playsInline: true,
				className: "max-h-[70dvh] w-full rounded-xl bg-black object-contain"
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
// src/features/shop/Shop.jsx
var START_VIDEO = `/animalrestaurantshop/videos/start.mp4`;
var quantityId = (category, key) => JSON.stringify([category, key]);
function Shop({ user, onUser, shop, onReload, onRefresh, onPurchase }) {
	const navigate = useNavigate();
	const requestPending = useRequestPending();
	const { section } = useParams();
	const tabs = shop.tabs || [];
	const tabId = section || tabs[0]?.id || null;
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [cart, setCart] = (0, import_react.useState)([]);
	const [cartOpen, setCartOpen] = (0, import_react.useState)(false);
	const [buying, setBuying] = (0, import_react.useState)(false);
	const [guide, setGuide] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const maxQuantity = isAdmin(user) ? ADMIN_MAX_QTY : 100;
	const selectTab = (next) => navigate(`/shop/${next}`);
	(0, import_react.useEffect)(() => {
		const refreshClock = () => setNow(Date.now());
		const interval = window.setInterval(refreshClock, 3e4);
		window.addEventListener("focus", refreshClock);
		document.addEventListener("visibilitychange", refreshClock);
		return () => {
			window.clearInterval(interval);
			window.removeEventListener("focus", refreshClock);
			document.removeEventListener("visibilitychange", refreshClock);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!tabs.length) return;
		if (!section || section !== "topup" && !tabs.some((tab) => tab.id === section)) navigate(`/shop/${tabs[0].id}`, { replace: true });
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
	const needle = query.trim().toLowerCase();
	const entries = (0, import_react.useMemo)(() => resolveCart(cart, shop.tabs, maxQuantity, now), [
		cart,
		shop.tabs,
		maxQuantity,
		now
	]);
	const total = cartTotal(entries);
	const quantites = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const entry of entries) {
			const id = quantityId(entry.category, entry.key);
			map.set(id, (map.get(id) || 0) + entry.purchased);
		}
		return map;
	}, [entries]);
	const productsIn = (category) => (category?.products || []).filter((product) => matches(product, needle) && matchesShopFilter(product, filter, {
		cart,
		category: category.id,
		accountLimit: maxQuantity,
		now
	}));
	const products = (0, import_react.useMemo)(() => productsIn(current), [
		current,
		needle,
		filter,
		cart,
		maxQuantity,
		now
	]);
	const hits = (0, import_react.useMemo)(() => Object.fromEntries(tabs.map((tab) => [tab.id, productsIn(tab).length])), [
		tabs,
		needle,
		filter,
		cart,
		maxQuantity,
		now
	]);
	const { rows: productRows, pager: productPager } = usePaginatedData(products, `${tabId}|${needle}|${filter}`);
	const ownedCount = (current?.products || []).filter((product) => ownershipStatus(product) === true).length;
	const categoryProducts = current?.products || [];
	const eligible = categoryProducts.filter((node) => isDirectlyAvailable(node, now, maxQuantity));
	const categoryAdded = eligible.filter((node) => cart.some((line) => line.category === current.id && line.key === node.key && line.path.length === 0)).length;
	const allCategoryAdded = eligible.length > 0 && categoryAdded === eligible.length;
	const cartReady = shop.ready === true && !shop.loading && !shop.error && Array.isArray(shop.tabs);
	const canPurchase = cartReady && entries.length > 0 && entries.length <= 5e3 && entries.every((entry) => !entry.invalid) && Number.isSafeInteger(total) && total <= user.coins && !requestPending;
	const addToCart = (line, replaceLineId = null) => {
		if (buying) return;
		try {
			const baseline = replaceLineId ? cart.filter((entry) => cartLineId(entry) !== replaceLineId) : cart;
			const next = putInCart(baseline, line, shop.tabs, maxQuantity, now);
			setCart(next);
			setEditing(null);
			toast("Đã cập nhật giỏ hàng");
		} catch (error) {
			toast(error.message || "Không thể thêm vào giỏ", "err");
		}
	};
	const toggleCategoryCart = () => {
		if (!current || !shop.tabs || shop.ready !== true || buying || !eligible.length) return;
		if (allCategoryAdded) {
			setCart(removeCategoryFromCart(cart, current.id));
			toast("Đã xóa vật phẩm thuộc danh mục khỏi giỏ");
		} else {
			const next = addCategoryToCart(cart, current.id, categoryProducts, shop.tabs, maxQuantity, now);
			setCart(next);
			toast(`Đã thêm ${next.length - cart.length} loại vật phẩm vào giỏ`);
		}
	};
	const removeFromCart = (id) => {
		if (buying) return;
		const next = cart.filter((entry) => cartLineId(entry) !== id);
		setCart(next);
		if (!next.length) setCartOpen(false);
	};
	const clearCart = () => {
		if (!buying) {
			setCart([]);
			setCartOpen(false);
		}
	};
	const updateAmount = (id, amount) => {
		if (buying) return;
		setCart((currentCart) => currentCart.map((entry) => cartLineId(entry) === id ? {
			...entry,
			amount
		} : entry));
	};
	const editEntry = (entry) => {
		setCartOpen(false);
		setEditing({
			item: entry.node,
			category: tabs.find((tab) => tab.id === entry.category),
			line: entry
		});
	};
	const purchase = async () => {
		if (!canPurchase || buying || getPendingRequestCount() > 0) return;
		const fresh = resolveCart(cart, shop.tabs, maxQuantity, Date.now());
		if (fresh.some((entry) => entry.invalid) || cartTotal(fresh) > user.coins) {
			setNow(Date.now());
			toast("Giỏ hàng không còn hợp lệ; hãy kiểm tra lại", "err");
			return;
		}
		setBuying(true);
		try {
			const response = await buy(cartPayload(fresh));
			if (Number.isSafeInteger(response.coin)) onUser({
				...user,
				coin: response.coin,
				coins: response.coin
			});
			setCart([]);
			setCartOpen(false);
			setDone(true);
			toast(response.message || "Mua thành công");
			await onPurchase?.();
		} catch (error) {
			toastError(error);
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
		if (!shop.tabs) return shop.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorState, {
			message: shop.error,
			onRetry: onReload,
			loading: shop.loading
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopSkeleton, {});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopToolbar, {
				title: current?.name,
				count: products.length,
				ownedCount,
				query,
				onQuery: setQuery,
				filter,
				onFilter: setFilter,
				pager: products.length ? productPager : null,
				loading: shop.loading,
				onReload
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-mute",
					children: [
						"Trong danh mục: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-fg",
							children: [
								formatNumber(categoryAdded),
								" / ",
								formatNumber(eligible.length)
							]
						}),
						" vật phẩm thông thường đã thêm",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: " · Sản phẩm có tùy chọn cần chọn riêng"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: allCategoryAdded ? "ghost" : "solid",
					className: allCategoryAdded ? "text-bad!" : "",
					disabled: shop.ready !== true || buying || !eligible.length,
					onClick: toggleCategoryCart,
					children: [allCategoryAdded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrash, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShoppingCart, { size: 15 }), allCategoryAdded ? "Xóa tất cả" : "Thêm tất cả vào giỏ"]
				})]
			}),
			!products.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyProducts, {
				searching: !!needle || filter !== "all",
				tabs,
				hits,
				onSelect: selectTab
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid animate-fade gap-2 transition-opacity sm:grid-cols-2 xl:grid-cols-3",
				children: productRows.map((product, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductItem, {
					p: product,
					poor: hasPrice(product) && product.price > user.coins,
					cartQuantity: quantites.get(quantityId(current.id, product.key)) || 0,
					maxQuantity,
					onBuy: () => !buying && setEditing({
						item: product,
						category: current,
						line: null
					}),
					now
				}, `${product.key}-${index}`))
			}, tabId)
		] });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: shop.ready === false ? "md:px-6 md:py-6" : "md:grid md:grid-cols-[220px_1fr] md:gap-6 md:px-6 md:py-6",
		children: [
			shop.ready !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryNav, {
				tabs: shop.tabs,
				tabId,
				hits,
				onSelect: selectTab
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: `app-screen min-w-0 md:p-0 ${cart.length ? "pb-28 md:pb-24" : ""}`,
				children: topup && shop.ready !== false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopUp, {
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
									formatNumber(cartCount(entries)),
									" vật phẩm"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 flex items-center gap-1 text-xs font-bold text-coin",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, { size: 13 }),
									" ",
									formatNumber(total)
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 rounded-lg bg-lime px-3 py-2 text-[11px] font-extrabold text-bg",
							children: "Xem giỏ & mua"
						})
					]
				})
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
				onAdd: addToCart,
				onRemove: removeFromCart,
				onClose: () => setEditing(null),
				onTopUp: () => {
					setEditing(null);
					selectTab(TOPUP);
				}
			}, `${editing?.category?.id || ""}:${editing?.item?.key || ""}:${editing?.line?.lineId || ""}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDialog, {
				open: cartOpen,
				entries,
				coins: user.coins,
				ready: cartReady,
				buying,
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
