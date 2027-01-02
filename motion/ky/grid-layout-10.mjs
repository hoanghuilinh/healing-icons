import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nenDuong, itDang } from "./grid-layout-9.mjs";
// Vách dọc là lá thép kẹp hai đầu: [u, w] là độ lồi ở chỗ vạch trên (y 9) và vạch dưới (y 15) thúc vào. Hai vạch vẽ liền trong cùng nấc với vách nên không bao giờ rời hay đâm lòi.
const s = (n) => `${+n.toFixed(2)}`, BO = 2.3333, K = 0.4477, Y0 = 3, Y1 = 21;
const nut = (u, w) => [[Y0, 0, 0.28 * u - 0.06 * w], [9, u, (w - u * 0.1) / 11], [15, w, (w * 0.1 - u) / 11], [Y1, 0, 0.06 * u - 0.28 * w]];
const oBo = ([x0, y0, x1, y1], r) => `M${s(x0 + r)} ${s(y0)}H${s(x1 - r)}A${r} ${r} 0 0 1 ${s(x1)} ${s(y0 + r)}V${s(y1 - r)}A${r} ${r} 0 0 1 ${s(x1 - r)} ${s(y1)}H${s(x0 + r)}A${r} ${r} 0 0 1 ${s(x0)} ${s(y1 - r)}V${s(y0 + r)}A${r} ${r} 0 0 1 ${s(x0 + r)} ${s(y0)}Z`;
/** Độ lồi và độ dốc của vách ở cao độ y. */
const tai = (N, y) => {
  if (y <= Y0) return [y, 0, 0]; if (y >= Y1) return [y, 0, 0];
  const i = N.findIndex((n) => n[0] > y) - 1, [a, p, m] = N[i], [b, q, n] = N[i + 1], h = b - a, t = (y - a) / h;
  return [y, (2 * t ** 3 - 3 * t * t + 1) * p + (t ** 3 - 2 * t * t + t) * h * m + (3 * t * t - 2 * t ** 3) * q + (t ** 3 - t * t) * h * n, ((6 * t * t - 6 * t) * (p - q)) / h + (3 * t * t - 4 * t + 1) * m + (3 * t * t - 2 * t) * n];
};
/** Vách từ nút này sang nút kia, x là chỗ vách đứng lúc nghỉ. */
const noi = (x, D) => D.slice(1).map(([b, q, n], i) => { const [a, p, m] = D[i], h = (b - a) / 3; return `C${s(x + p + m * h)} ${s(a + h)} ${s(x + q - n * h)} ${s(b - h)} ${s(x + q)} ${s(b)}`; }).join("");
const lap = (N, a, b) => [tai(N, a), ...N.filter(([y]) => y > a + 0.01 && y < b - 0.01), tai(N, b)];
const thep = ([u, w]) => `M4 9H${s(14.3333 + u - 0.3333)}M4 15H${s(14.3333 + w - 0.3333)}M14.3333 3${u || w ? noi(14.3333, nut(u, w)) : "V21"}`;
// Nền đi từ trên xuống cho cùng chiều với vách.
const nenDuo = ([u, w]) => `M14.3333 3${u || w ? noi(14.3333, nut(u, w)) : "V21"}H19C19.7359 21 20.3333 20.4025 20.3333 19.6667V4.3333C20.3333 3.5975 19.7359 3 19 3Z`;
// Ba tấm bên trái là ba thanh đứng yên vẽ dài quá vách, mặt nạ theo nấc xén đầu phải cong theo vách kèm hai góc bo.
const HANG = [[2, 7.3333], [9.3333, 14.6667], [16.6667, 22]], THANH = mang("khung", HANG.map(([a, b]) => `M20 ${a}H5A${BO} ${BO} 0 0 0 2.6667 ${s(a + BO)}V${s(b - BO)}A${BO} ${BO} 0 0 0 5 ${b}H20Z`).join(""));
const dau = (N, y0, y1) => {
  const D = lap(N, y0 + BO, y1 - BO), [a, p, m] = D[0], [b, q, n] = D.at(-1), X = 14, c = BO * (1 - K);
  return `L${s(X + p - BO)} ${s(y0)}C${s(X + p - BO * K)} ${s(y0)} ${s(X + p - m * c)} ${s(a - c)} ${s(X + p)} ${s(a)}${noi(X, D)}C${s(X + q + n * c)} ${s(b + c)} ${s(X + q - BO * K)} ${s(y1)} ${s(X + q - BO)} ${s(y1)}`;
};
const xenTo = ([u, w]) => `M24 1H11${HANG.map(([a, b]) => dau(nut(u, w), a, b)).join("")}V23H24Z`;
const phaiTo = ([u, w]) => {
  if (!u && !w) return oBo([16, 2, 21.3333, 22], BO);
  const D = lap(nut(u, w), 2 + BO, 22 - BO), [a, p, m] = D[0], [b, q, n] = D.at(-1), c = BO * (1 - K);
  return `M19 2H${s(16 + p + BO)}C${s(16 + p + BO * K)} 2 ${s(16 + p - m * c)} ${s(a - c)} ${s(16 + p)} ${s(a)}${noi(16, D)}C${s(16 + q + n * c)} ${s(b + c)} ${s(16 + q + BO * K)} 22 ${s(16 + q + BO)} 22H19A2.33 2.33 0 0 0 21.33 19.67V4.33A2.33 2.33 0 0 0 19 2Z`;
};
const KHUNG = net("khung", "M19 3H5C4.2636 3 3.6667 3.597 3.6667 4.3333V19.6667C3.6667 20.4031 4.2636 21 5 21H19C19.7364 21 20.3333 20.4031 20.3333 19.6667V4.3333C20.3333 3.597 19.7364 3 19 3Z");
/** u, w: vạch trên, vạch dưới thúc vách lồi bao nhiêu (dương là sang phải); root: cả khung. Mốc đếm bằng khung 60 Hz. */
export const haiNong = (dur, u, w, root) => {
  const [U, W] = [u, w].map((m) => doc("tx", k60(m), dur)), P = dangNe(dur, "v", itDang(dur, (t) => [U(t), W(t)], 0.55, 0.18), [0.01, 0.01]);
  const trai = khoet(lopDang(P, (v) => nenDuong(xenTo(v)), "mang", "#000"), THANH), phai = lopDang(P, (v) => nenDuong(phaiTo(v)), "mang", 2);
  return {
    spec: spec(dur, { root: Object.fromEntries(Object.entries({ o: "12 12", ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])), khung: { o: "12 12" }, ...P.bp }, { tron: true }),
    ve: { outline: lopDang(P, (v) => nenDuong(thep(v)), "net", 2) + KHUNG, "outline-duo": mo(0.3, lopDang(P, (v) => nenDuong(nenDuo(v)), "mang", 2)) + KHUNG + lopDang(P, (v) => nenDuong(thep(v)), "net"), fill: phai + trai, "fill-duo": mo(0.4, phai) + trai },
  };
};
export default {
  y: "Hai nòng súng: vạch trên rụt lại rồi thúc mạnh làm vách lồi ra ở đó, vạch dưới thúc bồi, vách uốn hình chữ S đổi bên, rồi vách bật thẳng quá đà đẩy lùi cả hai vạch",
  ...haiNong(900, "6S -1.3, 8L -1.3, 12F 2.9, 16L 2.9, 21F -1.2, 26L -1.2, 32S -1.3, 39S .5, 47S 0", "6S 0, 11L 0, 14O -.8, 17S -1.3, 21F 2.9, 26L 2.9, 33S -1.3, 41S .5, 49S 0", {
    tx: "8L 0, 13O 1, 17S .3, 19L .3, 23O 1.5, 26L 1.5, 34S -.9, 42S .2, 50S 0",
  }),
};
