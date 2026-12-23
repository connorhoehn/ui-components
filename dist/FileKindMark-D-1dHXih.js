import { f as e } from "./Button-CNs6s-fA.js";
import { A as t, At as n, C as r, Lt as i, Pt as a, f as o, it as s, l as c, v as l } from "./Icons-DxbpIG3P.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/shared/FileKindMark.tsx
var f = {
	page: "Page",
	presentation: "Presentation",
	recording: "Recording",
	transcript: "Transcript",
	diagram: "Diagram",
	folder: "Folder",
	agent: "Agent",
	experiment: "Experiment",
	call: "Call",
	conversation: "Conversation",
	media: "Media",
	workflow: "Workflow",
	sheet: "Sheet",
	notebook: "Notebook"
}, p = {
	page: "bg-info-bg text-info-fg",
	presentation: "bg-accent-bg text-accent-fg",
	recording: "bg-danger-bg text-danger-fg",
	transcript: "bg-warning-bg text-warning-fg",
	diagram: "bg-success-bg text-success-fg",
	folder: "bg-surface-hover text-text-secondary",
	agent: "bg-accent-bg text-accent-fg",
	experiment: "bg-warning-bg text-warning-fg",
	call: "bg-success-bg text-success-fg",
	conversation: "bg-info-bg text-info-fg",
	media: "bg-accent-bg text-accent-fg",
	workflow: "bg-surface-hover text-text-secondary",
	sheet: "bg-success-bg text-success-fg",
	notebook: "bg-warning-bg text-warning-fg"
}, m = "bg-transparent text-text-secondary", h = {
	sm: 14,
	md: 18,
	lg: 22,
	xl: 28,
	"2xl": 36
}, g = {
	sm: "h-[18px] w-[18px] rounded",
	md: "h-[22px] w-[22px] rounded-[5px]",
	lg: "h-7 w-7 rounded-md",
	xl: "h-8 w-8 rounded-lg",
	"2xl": "h-10 w-10 rounded-lg"
}, _ = {
	sm: 12,
	md: 14,
	lg: 16,
	xl: 20,
	"2xl": 36
}, v = (e) => p[e].split(" ").filter((e) => e.startsWith("text-")).join(" ");
function y(e) {
	return {
		width: e,
		height: e,
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0
	};
}
function b({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		...y(e),
		children: [/* @__PURE__ */ u("path", { d: "M7 2.5c.4 2.6 1.6 3.8 4.2 4.2-2.6.4-3.8 1.6-4.2 4.2-.4-2.6-1.6-3.8-4.2-4.2C5.4 6.3 6.6 5.1 7 2.5Z" }), /* @__PURE__ */ u("path", { d: "M12.5 10.5c.2 1.2.8 1.8 2 2-1.2.2-1.8.8-2 2-.2-1.2-.8-1.8-2-2 1.2-.2 1.8-.8 2-2Z" })]
	});
}
function x({ size: e, ...t }) {
	return /* @__PURE__ */ d("svg", {
		...y(e),
		...t,
		children: [/* @__PURE__ */ u("rect", {
			x: "2",
			y: "2.5",
			width: "12",
			height: "11",
			rx: "1.5"
		}), /* @__PURE__ */ u("path", { d: "M2 6h12M2 9.75h12M6.25 6v7.5" })]
	});
}
function S({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		...y(e),
		children: [/* @__PURE__ */ u("path", { d: "M6.5 2h3M7 2v4.2L3.4 12.3A1 1 0 0 0 4.3 14h7.4a1 1 0 0 0 .9-1.7L9 6.2V2" }), /* @__PURE__ */ u("path", { d: "M5.2 10.5h5.6" })]
	});
}
function C({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		...y(e),
		children: [
			/* @__PURE__ */ u("rect", {
				x: "2",
				y: "3",
				width: "12",
				height: "10",
				rx: "1.5"
			}),
			/* @__PURE__ */ u("circle", {
				cx: "6",
				cy: "6.5",
				r: "1.2"
			}),
			/* @__PURE__ */ u("path", { d: "M14 10.5 10.8 7.8 6.5 12M2 12l2.6-2.4 1.8 1.6" })
		]
	});
}
function w({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		width: e,
		height: e,
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ u("rect", {
			x: "2",
			y: "3",
			width: "12",
			height: "8.5",
			rx: "1"
		}), /* @__PURE__ */ u("path", { d: "M4.5 6h5M4.5 8.5h3M8 11.5V14M6 14h4" })]
	});
}
function T({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		width: e,
		height: e,
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		"data-glyph": "deck-bars",
		children: [
			/* @__PURE__ */ u("rect", {
				x: "2.5",
				y: "8",
				width: "3",
				height: "5.5",
				rx: "0.5",
				className: "fill-success"
			}),
			/* @__PURE__ */ u("rect", {
				x: "6.5",
				y: "5",
				width: "3",
				height: "8.5",
				rx: "0.5",
				className: "fill-danger"
			}),
			/* @__PURE__ */ u("rect", {
				x: "10.5",
				y: "2.5",
				width: "3",
				height: "11",
				rx: "0.5",
				className: "fill-primary"
			}),
			/* @__PURE__ */ u("path", {
				d: "M1.5 14.25h13",
				stroke: "currentColor",
				strokeWidth: 1,
				strokeLinecap: "round",
				opacity: .35
			})
		]
	});
}
function E({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		width: e,
		height: e,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		"data-glyph": "slide-tile",
		children: [
			/* @__PURE__ */ u("rect", {
				x: "7",
				y: "3.5",
				width: "14",
				height: "17",
				rx: "1.5",
				className: "fill-danger-bg stroke-danger",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ u("path", {
				d: "M14 8h4M14 11h4M14 14h4",
				className: "stroke-danger",
				strokeWidth: "1.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ u("rect", {
				x: "2.5",
				y: "6.5",
				width: "11",
				height: "11",
				rx: "1.5",
				className: "fill-danger"
			}),
			/* @__PURE__ */ u("path", {
				d: "M6.3 15V9.2h2.3a1.8 1.8 0 0 1 0 3.6H6.3",
				stroke: "white",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
}
function D({ size: e }) {
	return /* @__PURE__ */ d("svg", {
		width: e,
		height: e,
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.6,
		strokeLinecap: "round",
		"aria-hidden": "true",
		"data-glyph": "diagram-nodes",
		className: "text-primary",
		children: [
			/* @__PURE__ */ u("circle", {
				cx: "4.25",
				cy: "4.25",
				r: "2"
			}),
			/* @__PURE__ */ u("circle", {
				cx: "11.75",
				cy: "11.75",
				r: "2"
			}),
			/* @__PURE__ */ u("path", { d: "M12.5 3.5 3.5 12.5M6.5 9.5l-.01.01M9.5 6.5l-.01.01" })
		]
	});
}
var O = {
	sm: "h-5 w-5",
	md: "h-6 w-6",
	lg: "h-7 w-7",
	xl: "h-8 w-8",
	"2xl": "h-10 w-10"
}, k = {
	sm: 18,
	md: 20,
	lg: 24,
	xl: 28,
	"2xl": 36
};
function A({ kind: d, size: f = "md", variant: y = "tinted", label: A, className: j, "data-testid": M = "file-kind-mark" }) {
	let N = y === "glyph" ? k[f] : y === "app" ? h[f] : _[f], P = y === "glyph" ? d === "presentation" ? /* @__PURE__ */ u(T, { size: N }) : d === "diagram" ? /* @__PURE__ */ u(D, { size: N }) : null : y === "app" ? d === "presentation" ? /* @__PURE__ */ u(E, { size: h[f] }) : d === "diagram" ? /* @__PURE__ */ u(D, { size: h[f] }) : null : null, F = f === "2xl" || y === "app" ? { strokeWidth: 1 } : {}, I = P ?? {
		page: /* @__PURE__ */ u(r, {
			size: N,
			...F
		}),
		presentation: /* @__PURE__ */ u(w, {
			size: N,
			...F
		}),
		recording: /* @__PURE__ */ u(a, {
			size: N,
			...F
		}),
		transcript: /* @__PURE__ */ u(n, {
			size: N,
			...F
		}),
		diagram: /* @__PURE__ */ u(i, {
			size: N,
			...F
		}),
		folder: /* @__PURE__ */ u(t, {
			size: N,
			...F
		}),
		agent: /* @__PURE__ */ u(b, {
			size: N,
			...F
		}),
		experiment: /* @__PURE__ */ u(S, {
			size: N,
			...F
		}),
		call: /* @__PURE__ */ u(s, {
			size: N,
			...F
		}),
		conversation: /* @__PURE__ */ u(o, {
			size: N,
			...F
		}),
		media: /* @__PURE__ */ u(C, {
			size: N,
			...F
		}),
		workflow: /* @__PURE__ */ u(c, {
			size: N,
			...F
		}),
		sheet: /* @__PURE__ */ u(x, {
			size: N,
			...F
		}),
		notebook: /* @__PURE__ */ u(l, {
			size: N,
			...F
		})
	}[d];
	return /* @__PURE__ */ u("span", {
		"data-testid": M,
		"data-kind": d,
		"data-variant": y,
		...A ? {
			role: "img",
			"aria-label": A
		} : { "aria-hidden": !0 },
		className: e("inline-grid shrink-0 place-items-center", y === "glyph" || y === "app" ? O[f] : g[f], y === "glyph" ? "bg-transparent" : y === "app" ? m : y === "outline" ? e("bg-transparent", v(d)) : y === "plain" ? m : p[d], j),
		children: I
	});
}
//#endregion
export { A as n, f as t };
