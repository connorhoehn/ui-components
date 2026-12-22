import { useEffect as e, useState as t } from "react";
//#region src/lib/useMediaQuery.ts
var n = (e) => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia(e) : null;
function r(r) {
	let [i, a] = t(() => n(r)?.matches ?? !1);
	return e(() => {
		let e = n(r);
		if (!e) return;
		let t = () => a(e.matches);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [r]), i;
}
//#endregion
export { r as t };
