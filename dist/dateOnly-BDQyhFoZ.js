//#region src/lib/dateOnly.ts
var e = /^(\d{4})-(\d{2})-(\d{2})$/;
function t(t) {
	if (typeof t != "string") return null;
	let n = t.trim();
	if (n === "") return null;
	let r = e.exec(n);
	if (r) {
		let e = Number(r[1]), t = Number(r[2]), n = Number(r[3]);
		if (t < 1 || t > 12 || n < 1 || n > 31) return null;
		let i = new Date(e, t - 1, n);
		return i.setFullYear(e, t - 1, n), i.getMonth() !== t - 1 || i.getDate() !== n ? null : i;
	}
	let i = new Date(n);
	return Number.isNaN(i.getTime()) ? null : i;
}
function n(e = /* @__PURE__ */ new Date()) {
	let t = new Date(e.getTime());
	return t.setHours(0, 0, 0, 0), t;
}
function r(e, r = /* @__PURE__ */ new Date()) {
	let i = t(e);
	return i ? n(i).getTime() < n(r).getTime() : !1;
}
function i(e) {
	let n = typeof e == "string" ? t(e) : e;
	return !n || Number.isNaN(n.getTime()) ? typeof e == "string" ? e.slice(0, 10) : "" : `${String(n.getFullYear()).padStart(4, "0")}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}
//#endregion
export { i as n, t as r, r as t };
