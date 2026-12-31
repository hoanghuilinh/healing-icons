import { spec, net, mang, mo, den, AN } from "./_dung.mjs";
import { chemNgam, VACH } from "./crosshairs-slash.mjs";
import { nuaTren, nuaDuoi } from "./pin-slash.mjs";
import { TAG } from "./tag-minus.mjs";
// "tren": nửa còn treo ở lỗ xỏ dây, dính với vạch; "duoi": nửa mang mũi nhãn. "n1" (cạnh trên phải) và "n2" (cạnh dưới trái) là hai đoạn viền mọc ra lúc vạch đã rút, thu lại khi lưỡi chém tới.
const TREN = "M7.5 16.5L3.7813 12.7813C3.2813 12.2813 3 11.6027 3 10.896V4.3333C3 3.5973 3.5973 3 4.3333 3H10.896C11.6027 3 12.2813 3.2813 12.7813 3.7813L16.5 7.5", DUOI = "M10.3301 19.3261L11.4493 20.4453C12.4906 21.4866 14.1786 21.4866 15.22 20.4453L20.4894 15.1757C21.5307 14.1346 21.5307 12.4465 20.4894 11.4052L19.3702 10.286";
const NOI = [["n1", "M19.3702 10.286L16.5 7.5"], ["n2", "M10.3301 19.3261L7.5 16.5"]];
/** Nhãn đang đu thì bị chém đứt, bản trong khung và bản tự do dùng chung. dua: dãy mốc góc nhãn đu quanh lỗ lúc vạch rút; roi: { r, x, y } nửa mũi rơi ra (xoay quanh lỗ rồi dời); giat: góc nửa còn treo và vạch bật ngược quanh lỗ. */
export const chemTag = (dur, { a, b, dua, roi: { r, x, y }, giat, dai = 125, giu = 30, ve = 180, xa = {} }) => {
  const { V, C, bp } = chemNgam(dur, { a, b, khoa: [a, b - 10], co: 1, ra: 0, xoay: 0, giat: 0 }), O = TAG.tam;
  const van = (k, qua = -0.12) => `${C}L 0, ${C + dai}O ${k}, ${C + dai + giu}L ${k}, ${C + dai + giu + ve}G ${(k * qua).toFixed(3)}, ${C + dai + giu + ve + 105}G 0`;
  const noi = (tu, toi, moc) => { const u = V.len(tu), v = V.xuong(toi) - 6; return { o: O, up: "duoi", d: `0L 1, ${u}L 1, ${u + moc}O 0, ${v}L 0, ${v + 26}L 1`, op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }; };
  // Khe hở đi theo "roi": song song với vạch lúc nhãn đu, chỉ rời ra cùng nửa mũi sau nhát chém (cho đu theo nhãn thì sinh khấc cạnh mũi vạch).
  const roi = { tx: van(x, -0.05), ty: van(y, -0.05) };
  return { tren: { o: O, r: dua, r2: van(giat) }, duoi: { o: O, r: dua, r2: van(r), ...roi }, roi: { o: O, r: van(r), ...roi }, hat: { o: O, r: van(giat) }, vach: { ...bp.vach, ...xa }, khe: { ...bp.khe, up: "roi", ...xa }, n1: noi(14.2, 14.6, 40), n2: noi(6, 8.6, 40) };
};
const DUR = 860, vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join(""), LO = den("tren", TAG.lo);
export default {
  y: "Vạch rút về góc cho tấm nhãn liền lại và đu nhẹ quanh lỗ xỏ dây, nhãn vừa đu về thì vạch chém phập xuống, nửa mũi đứt lìa rơi chéo ra, nửa còn treo trên dây nhẹ bẫng bật ngược lên, rồi hai nửa khép lại",
  spec: spec(DUR, chemTag(DUR, { a: 285, b: 375, dua: "70L 0, 205O -7.5, 232L -7.5, 345S 0", roi: { r: 7, x: 2.2, y: 0.9 }, giat: -5 }), { tron: true }),
  ve: {
    outline: vien + mang("tren", TAG.lo, 2) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(TAG.nen, 2), nuaDuoi(TAG.nen, 2)) + vien + mang("tren", TAG.lo) + net("vach", VACH),
    fill: nuaTren(TAG.khoi, 1, "a", LO) + nuaDuoi(TAG.khoi, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(TAG.khoi, 2), nuaDuoi(TAG.khoi, 2)) + mang("tren", TAG.lo) + net("vach", VACH),
  },
};
