import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-CFzNSo6n.js";
import { n as r, t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./IconButton-DBa7thdk.js";
import { h as o } from "./Icons-DxbpIG3P.js";
import { t as s } from "./imageMaxWidth-CoxKnqq_.js";
import { n as c } from "./InlinePlaceholder-DeO54bOm.js";
import { useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/shared/ImageFilmstrip.tsx
function f({ items: f, value: p, defaultValue: m, onValueChange: h, caption: g, aspect: _ = "landscape", maxThumbs: v = 6, onMore: y, label: b = "Views", maxWidth: x, navigation: S = !1, showPosition: C = !0, fill: w = !1, className: T, "data-testid": E = "image-filmstrip" }) {
	let [D, O] = l(m);
	if (f.length === 0) return null;
	let k = p ?? D ?? f[0].id, A = f.find((e) => e.id === k) ?? f[0], j = f.slice(0, Math.max(1, v)), M = f.length - j.length, N = (e) => {
		p === void 0 && O(e), h?.(e);
	}, P = f.indexOf(A), F = (e) => {
		let t = f[P + e];
		t && N(t.id);
	};
	return /* @__PURE__ */ d(r, {
		gap: "sm",
		"data-image-filmstrip": "",
		"data-testid": E,
		"data-max-width": x,
		onKeyDown: S ? (e) => {
			e.altKey || e.ctrlKey || e.metaKey || (e.key === "ArrowLeft" ? (e.preventDefault(), F(-1)) : e.key === "ArrowRight" && (e.preventDefault(), F(1)));
		} : void 0,
		className: e("min-w-0", w && "h-full min-h-0", !w && x && e("w-full", s[x]), T),
		children: [
			g != null && /* @__PURE__ */ u(i, {
				gap: "xs",
				align: "center",
				children: /* @__PURE__ */ u(n, {
					size: "sm",
					tone: "neutral",
					children: g
				})
			}),
			w ? /* @__PURE__ */ u("span", {
				"data-image-fit": "contain",
				"data-testid": `${E}-current`,
				className: "block min-h-0 flex-1",
				children: /* @__PURE__ */ u("img", {
					src: A.src,
					alt: A.alt ?? A.label,
					referrerPolicy: "no-referrer",
					draggable: !1,
					className: "block h-full w-full object-contain"
				})
			}) : /* @__PURE__ */ u(c, {
				images: [{
					src: A.src,
					alt: A.alt,
					label: A.label,
					description: A.description
				}],
				aspect: _,
				fit: "contain",
				"data-testid": `${E}-current`
			}),
			S && f.length > 1 && /* @__PURE__ */ d(i, {
				gap: "xs",
				align: "center",
				justify: "between",
				wrap: !1,
				role: "group",
				"aria-label": `${b} navigation`,
				"data-testid": `${E}-nav`,
				children: [
					/* @__PURE__ */ u(a, {
						size: "sm",
						"aria-label": "Previous",
						icon: /* @__PURE__ */ u(o, { dir: "left" }),
						disabled: P <= 0,
						onClick: () => F(-1),
						"data-testid": `${E}-prev`
					}),
					/* @__PURE__ */ d("span", {
						className: "flex min-w-0 items-baseline gap-2 text-sm",
						children: [/* @__PURE__ */ u("span", {
							className: "truncate font-medium text-text-primary",
							"data-testid": `${E}-current-label`,
							children: A.label
						}), C && /* @__PURE__ */ d("span", {
							className: "shrink-0 text-xs text-text-secondary tabular-nums",
							"aria-live": "polite",
							"data-testid": `${E}-position`,
							children: [
								P + 1,
								" of ",
								f.length
							]
						})]
					}),
					/* @__PURE__ */ u(a, {
						size: "sm",
						"aria-label": "Next",
						icon: /* @__PURE__ */ u(o, { dir: "right" }),
						disabled: P >= f.length - 1,
						onClick: () => F(1),
						"data-testid": `${E}-next`
					})
				]
			}),
			f.length > 1 && /* @__PURE__ */ d(i, {
				gap: "xs",
				align: "center",
				wrap: !w,
				...w ? { className: "shrink-0 overflow-x-auto p-0.5 -m-0.5" } : {},
				role: "group",
				"aria-label": b,
				"data-testid": `${E}-thumbs`,
				children: [j.map((t) => {
					let n = t.id === A.id;
					return /* @__PURE__ */ u("button", {
						type: "button",
						"data-ui-part": "",
						"data-filmstrip-thumb": t.id,
						"aria-pressed": n,
						"aria-label": t.label,
						title: t.label,
						onClick: () => N(t.id),
						className: e("block h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-surface-inset p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", n ? "border-primary ring-1 ring-primary" : "border-border hover:border-border-emphasis"),
						children: /* @__PURE__ */ u("span", {
							"data-ui-part": "",
							"data-image-fit": "contain",
							className: "block h-full w-full",
							children: /* @__PURE__ */ u("img", {
								"data-ui-part": "",
								src: t.src,
								...w ? { referrerPolicy: "no-referrer" } : {},
								alt: "",
								loading: "lazy",
								draggable: !1,
								className: "block h-full w-full object-contain"
							})
						})
					}, t.id);
				}), M > 0 && y && /* @__PURE__ */ d(t, {
					variant: "ghost",
					size: "sm",
					onClick: y,
					"data-testid": `${E}-more`,
					children: [
						"+",
						M,
						" more"
					]
				})]
			})
		]
	});
}
//#endregion
export { f as t };
