import { $ as resetPassword, An as __toESM, Cn as require_jsx_runtime, En as useNavigate, Lt as Logo, Q as passwordOtp, Tn as useLocation, Yt as Tabs, Z as login, an as Button, bn as IconAlertTriangle, et as signup, in as Field, kn as require_react, nn as toast, rn as toastError, sn as getPendingRequestCount, tn as OtpButton, tt as signupOtp, xn as createReactComponent, yn as IconArrowRight } from "./index.js";
import { i as validate, n as hasErrors, t as cleanOtp } from "./validate.js";
import { t as StrengthBar } from "./StrengthBar.js";
import { t as IconArrowLeft } from "./IconArrowLeft.js";
/**
* @license @tabler/icons-react v3.55.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconShieldCheck = /* @__PURE__ */ createReactComponent("outline", "shield-check", "ShieldCheck", [["path", {
	"d": "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06",
	"key": "svg-0"
}], ["path", {
	"d": "M15 19l2 2l4 -4",
	"key": "svg-1"
}]]);
// src/features/authentication/config.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LAST_USER_KEY = "username";
var EMPTY_FORM = {
	username: "",
	password: "",
	confirm: "",
	openid: "",
	otp: ""
};
var MODE_TABS = [["login", "Đăng nhập"], ["register", "Đăng ký"]];
var SUBMIT_LABELS = {
	login: "Đăng nhập",
	register: "Đăng ký",
	forgot: "Đặt lại mật khẩu"
};
// src/features/authentication/AuthHeader.jsx
var import_jsx_runtime = require_jsx_runtime();
function AuthHeader({ mode, onMode }) {
	if (mode === "forgot") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "quiet",
				size: "sm",
				className: "-ml-2",
				onClick: () => onMode("login"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconArrowLeft, { size: 15 }), " Quay lại đăng nhập"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "ui-heading",
				children: "Quên mật khẩu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "ui-description",
				children: "Đặt mật khẩu mới bằng mã OTP gửi tới mã người chơi của bạn."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
			equal: true,
			tabs: MODE_TABS,
			value: mode,
			onChange: onMode,
			label: "Đăng nhập hoặc đăng ký"
		})
	});
}
// src/features/authentication/AuthLayout.jsx
function AuthLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative grid min-h-dvh place-items-center px-4 py-[max(2rem,env(safe-area-inset-top))] sm:py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--color-lime)_12%,transparent),transparent_70%)]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md animate-rise",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "mb-6 flex flex-col items-center gap-3 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ui-description",
						children: "Quản lý tài khoản · Mua vật phẩm · Nạp xu"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "ui-card space-y-4 p-4 shadow-(--ui-shadow) sm:p-7",
					children
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "mt-5 text-center text-[11px] text-mute",
					children: "Animal Restaurant Shop"
				})
			]
		})]
	});
}
// src/features/authentication/Auth.jsx
function Auth({ onAuthed }) {
	const location = useLocation();
	const navigate = useNavigate();
	const mode = location.pathname === "/register" ? "register" : location.pathname === "/forgot" ? "forgot" : "login";
	const [form, setForm] = (0, import_react.useState)(() => ({
		...EMPTY_FORM,
		username: localStorage.getItem("username") || ""
	}));
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [sentKey, setSentKey] = (0, import_react.useState)(null);
	const [caps, setCaps] = (0, import_react.useState)(false);
	const [remember, setRemember] = (0, import_react.useState)(() => Boolean(localStorage.getItem(LAST_USER_KEY)));
	const running = (0, import_react.useRef)(false);
	const active = (0, import_react.useRef)(true);
	const requestKey = JSON.stringify([
		mode,
		form.username,
		form.password,
		form.openid.trim()
	]);
	const sent = sentKey === requestKey;
	(0, import_react.useEffect)(() => {
		active.current = true;
		return () => {
			active.current = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setErrors({});
		setSentKey(null);
		setCaps(false);
		setForm((previous) => ({
			...EMPTY_FORM,
			username: previous.username
		}));
	}, [mode]);
	const set = (field) => (event) => {
		let value = event.target.value;
		if (field === "otp") value = cleanOtp(value);
		else if (field === "username") value = value.replace(/\s/g, "");
		setForm((previous) => ({
			...previous,
			[field]: value,
			...[
				"username",
				"password",
				"openid"
			].includes(field) ? { otp: "" } : {}
		}));
		if ([
			"username",
			"password",
			"openid"
		].includes(field)) setSentKey(null);
		setErrors((previous) => ({
			...previous,
			[field]: ""
		}));
	};
	const setMode = (nextMode) => {
		if (nextMode === mode || running.current) return;
		navigate({
			pathname: `/${nextMode}`,
			search: location.search
		});
	};
	const info = () => ({
		username: form.username,
		password: form.password,
		openid: form.openid.trim()
	});
	const checkInfo = () => {
		const next = {
			username: validate.username(form.username),
			password: validate.password(form.password),
			confirm: form.confirm !== form.password ? "Mật khẩu nhập lại không khớp" : "",
			openid: validate.openid(form.openid)
		};
		setErrors(next);
		return !hasErrors(next);
	};
	const check = () => {
		const next = {};
		if (mode === "login") {
			if (!form.username) next.username = "Nhập tên đăng nhập";
			if (!form.password) next.password = "Nhập mật khẩu";
		} else {
			if (!checkInfo()) return false;
			next.otp = sent ? validate.otp(form.otp) : "Bấm “Gửi mã xác thực” để nhận mã mới";
		}
		setErrors(next);
		return !hasErrors(next);
	};
	const finishLogin = async () => {
		const result = await login(form.username, form.password);
		if (remember) localStorage.setItem(LAST_USER_KEY, form.username);
		else localStorage.removeItem(LAST_USER_KEY);
		toast(result.message);
		onAuthed(result.user);
	};
	const submit = async (event) => {
		event.preventDefault();
		if (running.current || getPendingRequestCount() > 0 || !check()) return;
		running.current = true;
		setLoading(true);
		try {
			if (mode === "login") await finishLogin();
			else if (mode === "register") {
				const result = await signup({
					...info(),
					otp: form.otp
				});
				toast(result.message || "Đăng ký thành công");
				try {
					await finishLogin();
				} catch (error) {
					toastError(error);
					navigate({
						pathname: "/login",
						search: location.search
					}, { replace: true });
				}
			} else {
				const result = await resetPassword({
					...info(),
					otp: form.otp
				});
				toast(result.message);
				navigate({
					pathname: "/login",
					search: location.search
				}, { replace: true });
			}
		} catch (error) {
			if (active.current && error.field) setErrors((previous) => ({
				...previous,
				[error.field]: error.message
			}));
			toastError(error);
		} finally {
			running.current = false;
			if (active.current) setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthHeader, {
		mode,
		onMode: setMode
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		noValidate: true,
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tên đăng nhập",
				value: form.username,
				onChange: set("username"),
				error: errors.username,
				autoComplete: "username",
				autoCapitalize: "none",
				placeholder: "username",
				disabled: loading
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: mode === "forgot" ? "Mật khẩu mới" : "Mật khẩu",
				placeholder: mode === "forgot" ? "newpassword" : "password",
				type: "password",
				value: form.password,
				onChange: set("password"),
				error: errors.password,
				autoComplete: mode === "login" ? "current-password" : "new-password",
				onKeyUp: (event) => setCaps(event.getModifierState?.("CapsLock")),
				onBlur: () => setCaps(false),
				disabled: loading
			}),
			caps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "-mt-2 flex items-center gap-1.5 text-[11px] text-coin",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconAlertTriangle, { size: 14 }), " Caps Lock đang bật"]
			}),
			mode !== "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StrengthBar, { value: form.password }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nhập lại mật khẩu",
					type: "password",
					value: form.confirm,
					onChange: set("confirm"),
					error: errors.confirm,
					autoComplete: "new-password",
					disabled: loading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Mã người chơi",
					hint: "Cài đặt → con mèo dưới cùng bên phải",
					placeholder: "openid",
					value: form.openid,
					onChange: set("openid"),
					error: errors.openid,
					autoCapitalize: "none",
					disabled: loading,
					right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OtpButton, {
						target: form.openid.trim(),
						requestKey,
						send: () => mode === "register" ? signupOtp(info()) : passwordOtp(info()),
						check: checkInfo,
						onSent: () => setSentKey(requestKey)
					})
				}),
				sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Mã xác thực",
					hint: "Cài đặt → phản hồi",
					maxLength: 12,
					autoCapitalize: "characters",
					autoFocus: true,
					autoComplete: "one-time-code",
					placeholder: "XXXXXXXXXXXX",
					value: form.otp,
					onChange: set("otp"),
					error: errors.otp,
					disabled: loading,
					className: "animate-rise [&_input]:text-center [&_input]:tracking-[0.2em]"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `flex items-center gap-2 rounded-lg border border-dashed p-3 text-[11px] ${errors.otp ? "border-bad/60 text-bad" : "border-line text-mute"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShieldCheck, {
							size: 16,
							className: "shrink-0"
						}),
						" ",
						errors.otp || "Điền thông tin rồi bấm “Gửi mã xác thực”."
					]
				})
			] }),
			mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer items-center gap-2 text-xs text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: remember,
						onChange: (event) => setRemember(event.target.checked),
						className: "size-4 accent-lime"
					}), " Nhớ tên đăng nhập"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading,
					onClick: () => setMode("forgot"),
					className: "cursor-pointer text-xs text-mute underline hover:text-lime",
					children: "Quên mật khẩu?"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				loading,
				className: "min-h-12 w-full",
				children: [
					SUBMIT_LABELS[mode],
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconArrowRight, { size: 16 })
				]
			})
		]
	})] });
}
export { Auth as default };
