import { jsx as e } from "react/jsx-runtime";
//#region src/lib/commandWords.tsx
function t(t) {
	return t.split(/(\s+)/).map((t, n) => n % 2 ? t : /* @__PURE__ */ e("span", {
		className: "inline-block max-w-full break-words",
		children: t
	}, n));
}
//#endregion
export { t };
