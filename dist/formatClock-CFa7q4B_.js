//#region src/lib/formatClock.ts
function e(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e / 1e3)) : 0, n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
	return n > 0 ? `${n}:${String(r).padStart(2, "0")}:${i}` : `${r}:${i}`;
}
//#endregion
export { e as t };
