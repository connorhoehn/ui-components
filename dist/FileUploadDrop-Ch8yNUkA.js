import { f as e } from "./Button-CNs6s-fA.js";
import { t } from "./Banner-Dj9B8GJl.js";
import { useCallback as n, useRef as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/shared/FileUploadDrop.tsx
function s(e) {
	return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
}
function c(e, t) {
	return t.split(",").map((e) => e.trim().toLowerCase()).some((t) => t.startsWith(".") ? e.name.toLowerCase().endsWith(t) : t.endsWith("/*") ? e.type.startsWith(t.slice(0, -1)) : e.type === t);
}
function l({ accept: l, maxSize: u, multiple: d = !1, onFiles: f, onError: p, disabled: m = !1, label: h, hint: g, compact: _ = !1, className: v, "data-testid": y, inputTestId: b, inputProps: x }) {
	let [S, C] = i(!1), [w, T] = i(null), E = r(null), D = n((e) => {
		let t = Array.from(e);
		if (!d && t.length > 1) {
			let e = "Only one file is allowed.";
			return T(e), p?.(e), null;
		}
		for (let e of t) {
			if (l && !c(e, l)) {
				let t = `"${e.name}" has an unsupported file type.`;
				return T(t), p?.(t), null;
			}
			if (u && e.size > u) {
				let t = `"${e.name}" exceeds the ${s(u)} size limit.`;
				return T(t), p?.(t), null;
			}
		}
		return T(null), t;
	}, [
		l,
		u,
		d,
		p
	]), O = n((e) => {
		if (e.preventDefault(), C(!1), m) return;
		let t = D(e.dataTransfer.files);
		t && f(t);
	}, [
		m,
		D,
		f
	]), k = n((e) => {
		e.preventDefault(), m || C(!0);
	}, [m]), A = n(() => {
		C(!1);
	}, []), j = n((e) => {
		if (!e.target.files || e.target.files.length === 0) return;
		let t = D(e.target.files);
		t && f(t), e.target.value = "";
	}, [D, f]), M = u ? `Up to ${s(u)}` : void 0, N = l ?? void 0, P = g === !1 ? null : g === void 0 ? N || M ? [N, M].filter(Boolean).join(" · ") : null : g;
	return /* @__PURE__ */ o("div", {
		className: e("flex flex-col gap-2", v),
		"data-testid": y,
		children: [
			/* @__PURE__ */ o("div", {
				"data-ui-part": "",
				role: "button",
				"data-ui-dropzone": "",
				tabIndex: m ? -1 : 0,
				"aria-label": h ?? "File upload drop zone",
				"aria-disabled": m,
				onDrop: O,
				onDragOver: k,
				onDragLeave: A,
				onClick: () => !m && E.current?.click(),
				onKeyDown: (e) => {
					!m && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), E.current?.click());
				},
				"data-compact": _ ? "" : void 0,
				className: e("flex items-center justify-center gap-2 rounded-xl border-2 border-dashed transition-colors duration-150", _ ? "flex-row px-4 py-2.5 text-left" : "flex-col px-6 py-10 text-center", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]", S ? "border-[var(--color-primary)] bg-[rgba(59,130,246,0.06)]" : "border-[var(--color-border)] bg-[var(--color-surface-hover)]", m ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-[var(--color-primary)] hover:bg-[rgba(59,130,246,0.04)]"),
				children: [/* @__PURE__ */ o("svg", {
					width: _ ? 24 : 32,
					height: _ ? 24 : 32,
					viewBox: "0 0 32 32",
					fill: "none",
					"aria-hidden": "true",
					className: "text-[var(--color-text-tertiary)]",
					children: [/* @__PURE__ */ a("path", {
						d: "M10 20a6 6 0 1 1 7-5.917V22m0-7.917 3 3m-3-3-3 3",
						stroke: "currentColor",
						strokeWidth: "1.75",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}), /* @__PURE__ */ a("rect", {
						x: "2",
						y: "2",
						width: "28",
						height: "28",
						rx: "6",
						stroke: "currentColor",
						strokeWidth: "1.5",
						opacity: ".2"
					})]
				}), /* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("p", {
					className: "text-sm font-semibold text-[var(--color-text-primary)]",
					children: h ?? (S ? "Drop to upload" : "Drag & drop or click to upload")
				}), P != null && P !== "" && /* @__PURE__ */ a("p", {
					className: "text-xs text-[var(--color-text-tertiary)] mt-0.5",
					"data-testid": y ? `${y}-hint` : void 0,
					children: P
				})] })]
			}),
			w && /* @__PURE__ */ a(t, {
				variant: "error",
				onDismiss: () => T(null),
				children: w
			}),
			/* @__PURE__ */ a("input", {
				"data-ui-part": "",
				"aria-hidden": "true",
				tabIndex: -1,
				...x,
				ref: E,
				type: "file",
				accept: l,
				multiple: d,
				disabled: m,
				"data-testid": b,
				className: "hidden",
				onChange: j
			})
		]
	});
}
//#endregion
export { l as t };
