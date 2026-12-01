import { _n as __toESM, gn as require_react } from "./index.js";
// src/shared/hooks/useRemoteResource.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var initial = (enabled, key) => ({
	key,
	data: null,
	loading: Boolean(enabled),
	error: ""
});
function useRemoteResource(fetcher, enabled = true, resourceKey = null) {
	const [state, setState] = (0, import_react.useState)(() => initial(enabled, resourceKey));
	const current = (0, import_react.useRef)(null);
	const fetcherRef = (0, import_react.useRef)(fetcher);
	fetcherRef.current = fetcher;
	const reload = (0, import_react.useCallback)(() => {
		const session = current.current;
		if (!session) return Promise.resolve(null);
		if (session.operation) return session.operation;
		const fetchResource = fetcherRef.current;
		const active = () => current.current === session;
		setState((previous) => ({
			...previous,
			loading: true,
			error: ""
		}));
		const operation = Promise.resolve().then(() => {
			if (!active()) return null;
			return fetchResource();
		}).then((data) => {
			if (!active()) return null;
			setState({
				key: session.key,
				data,
				loading: false,
				error: ""
			});
			return data;
		}).catch((error) => {
			if (active()) setState((previous) => ({
				...previous,
				loading: false,
				error: error?.message || "Không tải được dữ liệu"
			}));
			return null;
		}).finally(() => {
			if (active()) session.operation = null;
		});
		session.operation = operation;
		return operation;
	}, []);
	const setData = (0, import_react.useCallback)((value) => {
		const session = current.current;
		if (!session || session.key !== resourceKey) return;
		setState((previous) => {
			if (current.current !== session || previous.key !== session.key) return previous;
			return {
				...previous,
				data: typeof value === "function" ? value(previous.data) : value
			};
		});
	}, [resourceKey]);
	(0, import_react.useEffect)(() => {
		setState(initial(enabled, resourceKey));
		if (!enabled) return;
		const session = {
			key: resourceKey,
			operation: null
		};
		current.current = session;
		reload();
		return () => {
			if (current.current === session) current.current = null;
		};
	}, [
		enabled,
		resourceKey,
		reload
	]);
	const visible = enabled && state.key === resourceKey ? state : initial(enabled, resourceKey);
	return {
		data: visible.data,
		setData,
		loading: visible.loading,
		error: visible.error,
		reload
	};
}
export { useRemoteResource as t };
