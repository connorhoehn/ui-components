//#region src/lib/luminance.ts
function e(e) {
	let t = e.trim(), n, r, i, a = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);
	if (a) {
		let e = a[1], t = e.length <= 4, o = (n) => parseInt(t ? e[n] + e[n] : e.slice(n * 2, n * 2 + 2), 16);
		[n, r, i] = [
			o(0),
			o(1),
			o(2)
		];
	} else {
		let e = /^rgba?\(\s*([0-9.]+)[\s,]+([0-9.]+)[\s,]+([0-9.]+)/i.exec(t);
		if (!e) return null;
		[n, r, i] = [
			Number(e[1]),
			Number(e[2]),
			Number(e[3])
		];
	}
	if (![
		n,
		r,
		i
	].every((e) => Number.isFinite(e))) return null;
	let o = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * o(n) + .7152 * o(r) + .0722 * o(i);
}
function t(t) {
	let n = e(t);
	return n !== null && n > .179 ? "#0f172a" : "#ffffff";
}
//#endregion
export { e as n, t };
