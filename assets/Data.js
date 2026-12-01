import { Bt as Tabs, Ft as Skeleton, It as ErrorState, Kt as toast, N as parseDataFile, O as adminSaveData, Rt as Ft, Wt as Dialog, Xt as useRequestPending, Yt as Button, Zt as getPendingRequestCount, _n as __toESM, gn as require_react, in as IconFileUpload, m as adminData, mn as useParams, nn as IconRefresh, pn as useNavigate, qt as toastError, un as require_jsx_runtime } from "./index.js";
import { n as IconLock, r as IconCopy, t as copyText } from "./clipboard.js";
import { t as CatalogIcon } from "./CatalogIcon.js";
import { t as Head } from "./Head.js";
import { t as useRemoteResource } from "./useRemoteResource.js";
// src/features/administration/Data.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VIEW_HEIGHT = "h-[clamp(22rem,62dvh,48rem)] min-h-72";
var VIEW_OPTIONS = {
	readOnly: true,
	domReadOnly: true,
	automaticLayout: true,
	minimap: { enabled: false },
	fontFamily: "'JetBrains Mono', ui-monospace, monospace",
	fontSize: 12,
	lineHeight: 20,
	lineNumbers: "off",
	scrollBeyondLastLine: false,
	wordWrap: "on",
	wrappingIndent: "indent",
	renderValidationDecorations: "off"
};
function ViewSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${VIEW_HEIGHT} space-y-2.5 bg-bg p-4`,
		"aria-busy": "true",
		children: [
			40,
			62,
			55,
			70,
			48,
			66,
			35,
			58,
			44,
			30
		].map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "h-3",
			style: {
				width: `${w}%`,
				marginLeft: `${i % 3 * 1.5}rem`
			}
		}, i))
	});
}
function DataSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-busy": "true",
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-w-0 gap-1 overflow-hidden rounded-xl border border-line bg-panel p-1",
			children: Array.from({ length: 16 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-11 w-28 shrink-0 rounded-lg" }, i))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "ui-card min-w-0 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-[46px] items-center gap-2 border-b border-line px-3 py-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "size-4 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-40 max-w-full" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "ml-auto h-8 w-24 shrink-0" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewSkeleton, {})]
		})]
	});
}
function DataViewer({ doc }) {
	const value = (0, import_react.useMemo)(() => JSON.stringify(doc.data, null, 2), [doc.data]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "ui-card min-w-0 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-[46px] min-w-0 items-center gap-2 border-b border-line px-3 py-2.5 text-xs text-mute",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLock, {
					size: 16,
					className: "shrink-0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1 truncate",
					children: [doc.name || doc.key, " · Chỉ đọc"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "quiet",
					size: "sm",
					className: "shrink-0",
					onClick: () => copyText(value, "Đã sao chép dữ liệu JSON"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCopy, { size: 15 }), " Sao chép"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: VIEW_HEIGHT,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ft, {
				value,
				language: "json",
				theme: "vs-dark",
				options: {
					...VIEW_OPTIONS,
					ariaLabel: `${doc.name || doc.key} — dữ liệu chỉ đọc`
				},
				loading: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewSkeleton, {})
			}, doc.key)
		})]
	});
}
function AdminData() {
	const { section } = useParams();
	const navigate = useNavigate();
	const pending = useRequestPending();
	const { data, loading, error, reload } = useRemoteResource(async () => (await adminData()).data);
	const [file, setFile] = (0, import_react.useState)(null);
	const [reading, setReading] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const busy = (0, import_react.useRef)(false);
	const input = (0, import_react.useRef)(null);
	const active = data?.find((doc) => doc.key === section) ?? data?.[0];
	(0, import_react.useEffect)(() => {
		if (active && section !== active.key) navigate(`/administrator/data/${encodeURIComponent(active.key)}`, { replace: true });
	}, [
		active?.key,
		section,
		navigate
	]);
	const tabs = (0, import_react.useMemo)(() => (data || []).map((doc) => [
		doc.key,
		doc.name || doc.key,
		({ size, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogIcon, {
			svg: doc.icon,
			size,
			className
		})
	]), [data]);
	const chooseFile = async (event) => {
		const selected = event.target.files?.[0];
		event.target.value = "";
		if (!selected || busy.current) return;
		if (selected.size > 20971520) {
			toast("File dữ liệu không được vượt quá 20 MB", "err");
			return;
		}
		busy.current = true;
		setReading(true);
		try {
			const documents = parseDataFile(await selected.text());
			setFile({
				name: selected.name,
				size: selected.size,
				documents
			});
		} catch (e) {
			toastError(e);
		} finally {
			busy.current = false;
			setReading(false);
		}
	};
	const upload = async () => {
		if (!file || busy.current || getPendingRequestCount() > 0) return;
		busy.current = true;
		setUploading(true);
		try {
			const result = await adminSaveData(file.documents);
			setFile(null);
			toast(result.message || "Cập nhật dữ liệu thành công");
			await reload();
		} catch (e) {
			toastError(e);
		} finally {
			busy.current = false;
			setUploading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "Dữ liệu",
				sub: "Xem dữ liệu theo danh mục · Cập nhật toàn bộ bằng file JSON"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "min-w-0 text-xs text-mute",
					children: data ? `${data.length} danh mục · Chỉ đọc` : "Cấu hình dữ liệu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: input,
							type: "file",
							accept: ".json,.txt,application/json,text/plain",
							className: "sr-only",
							tabIndex: -1,
							"aria-label": "Chọn file dữ liệu JSON",
							onChange: chooseFile
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							requestAction: true,
							variant: "ghost",
							disabled: loading || uploading,
							onClick: reload,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconRefresh, { size: 16 }), " Tải lại"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: reading || uploading,
							loading: reading,
							onClick: () => input.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFileUpload, { size: 16 }), " Upload dữ liệu"]
						})
					]
				})]
			}),
			!data ? error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorState, {
				message: error,
				onRetry: reload,
				loading
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataSkeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-xs text-bad",
				children: error
			}), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				tabs,
				value: active.key,
				label: "Danh mục dữ liệu",
				onChange: (key) => navigate(`/administrator/data/${encodeURIComponent(key)}`)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataViewer, { doc: active })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ui-card p-5 text-sm text-mute",
				children: "Chưa có danh mục dữ liệu. Upload file JSON để cập nhật."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!file,
				title: "Cập nhật toàn bộ dữ liệu từ file",
				closeDisabled: uploading,
				onClose: () => {
					if (!uploading) setFile(null);
				},
				children: file && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "break-all text-sm font-bold",
							children: file.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-mute",
							children: [
								file.documents.length,
								" danh mục · ",
								Math.ceil(file.size / 1024).toLocaleString("vi-VN"),
								" KB"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-40 space-y-1 overflow-y-auto rounded-lg border border-line bg-bg p-3",
							children: file.documents.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "break-all text-xs",
								children: [
									doc.name || doc.key,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-mute",
										children: [
											"(",
											doc.key,
											")"
										]
									})
								]
							}, doc.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-mute",
							children: "Toàn bộ danh mục trong file sẽ được gửi trong một request. Danh mục trùng key được cập nhật, danh mục mới được thêm; danh mục không có trong file không bị xóa."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								disabled: uploading,
								onClick: () => setFile(null),
								children: "Hủy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								requestAction: true,
								loading: uploading,
								disabled: pending || uploading,
								onClick: upload,
								children: "Cập nhật dữ liệu"
							})]
						})
					]
				})
			})
		]
	});
}
export { AdminData as default };
