import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai } from "./link-2-slash.mjs";
// ---- Dùng chung cho crosshairs-slash và crosshairs-2-slash: vạch rút hẳn về góc cho vòng ngắm liền lại, tâm ngắm co vào khoá mục tiêu, vạch chém xuống,
// nửa trên dính với vạch giật lên, nửa dưới văng ra rồi về. "tren", "duoi": hai nửa; "hat": phần giật lên của riêng vạch (vạch không co theo vòng). ----
const DO = Math.PI / 180, so = (n) => +n.toFixed(3);
/** Cung tròn bán kính r từ góc a tới góc b (độ), vẽ bằng nhiều đoạn ngắn để d đo đúng. */
export const cung = (r, a, b) => { const n = Math.ceil(Math.abs(b - a) / 2.5); return "M" + Array.from({ length: n + 1 }, (_, i) => { const g = (a + ((b - a) * i) / n) * DO; return `${so(12 + r * Math.cos(g))} ${so(12 + r * Math.sin(g))}`; }).join("L"); };
/** Nửa đĩa bán kính r ở phía trên (dau -1) hoặc phía dưới (dau 1) của vạch, lấn qua đường chéo ,8 để hai nửa không hở sọc lúc liền. */
export const nuaDia = (r, dau) => { const e = 0.8, h = Math.sqrt(r * r - e * e), q = Math.SQRT1_2, p = (u, v) => `${so(12 + (u - v * dau) * q)} ${so(12 + (-u - v * dau) * q)}`; return `M${p(h, e)}A${r} ${r} 0 1 ${dau < 0 ? 0 : 1} ${p(-h, e)}Z`; };
/** a, b: vạch bắt đầu chém, chém xong. co: cỡ vòng lúc khoá; ra, xoay: nửa dưới văng ra bao nhiêu (mỗi trục), xoay bao nhiêu độ; goc: lúc nghỉ cung dưới dừng cách trục ngang, trục dọc bao nhiêu độ; truoc: các mốc cỡ vòng trước lúc khoá ("120O 1.1, "). */
export const chemNgam = (dur, { a, b, khoa, co, ra, xoay, giat = 0.45, goc = 17.5, truoc = "" }) => {
  const V = chemXich(dur, 0.92, a, b), C = b - 12, h = (45 - goc) / 90 / 1.01, S = `${truoc}${truoc ? "" : `${khoa[0]}L 1, `}${khoa[1]}O ${co}, ${C + 120}L ${co}, ${C + 285}G 1`;
  const van = (k, qua) => `${C}L 0, ${C + 95}O ${k}, ${C + 120}L ${k}, ${C + 270}G ${qua}, ${C + 370}G 0`, G = van(-giat, 0.05), R = van(ra, -0.12);
  // Đầu cung dưới dài ra khi mũi vạch đã rút qua, thu lại ngay trước khi lưỡi chém tới.
  const kin = (x) => { const u = V.len(x) + 10, v = V.xuong(x) - 34; return { o: "12 12", up: "duoi", d: `0L ${h}, ${u}L ${h}, ${u + 85}O 0, ${v}L 0, ${v + 44}L ${h}`, op: V.op.dong }; };
  return { V, C, bp: {
    tren: { o: "12 12", s: S, tx: G, ty: G }, duoi: { o: "12 12", s: S, tx: R, ty: R, r: van(xoay, -xoay / 8) }, hat: { o: "12 12", tx: G, ty: G },
    vach: { ...V.vach, up: "hat" }, khe: V.khe("12 12", "duoi"), kt: kin(4.4), kp: kin(13.6), yen: { o: "12 12", up: "duoi", op: V.op.yen },
  } };
};
/** Vòng ngắm bán kính r: nửa trên liền, nửa dưới lúc chạy là hai cung từ giữa ra hai đầu ("yen" là nửa dưới lúc nghỉ). */
export const vong = (r, c = 1, goc = 17.5) => net("tren", cung(r, 135, 315), c) + net("yen", cung(r, -goc, 90 + goc), c) + net("kp", cung(r, 45, -45), c, AN) + net("kt", cung(r, 45, 135), c, AN);
/** Khoét khe hở 2 dưới vạch, dài ngắn cùng vạch. Lấn hẳn qua mép nửa dưới (-,8) để ở cỡ nhỏ không sót sợi mờ theo mép. */
export const KHE = dai("khe", -4, 3);
export { VACH };

// ---- crosshairs-slash ----
const DUR = 900;
// Bốn vạch ngắm chạy quanh vòng để dò. Trên và trái đi với nửa trên, phải và dưới đi với nửa dưới.
const vach4 = (d, c = 1) => ["nt", "nt", "nd", "nd"].map((p, i) => net(p, [`M12 ${d[0]}V${d[1]}`, `M${d[0]} 12H${d[1]}`, `M${24 - d[0]} 12H${24 - d[1]}`, `M12 ${24 - d[0]}V${24 - d[1]}`][i], c)).join("");
/** Bộ phận của crosshairs-slash (bản trong khung và bản tự do dùng chung). ngam: tham số của chemNgam; quet: góc các vạch ngắm đảo để dò. */
export const doNgam = (dur, ngam, quet) => {
  const { V, bp } = chemNgam(dur, ngam), u = V.len(9) - 25, v = V.xuong(9) - 25, dong = (up) => ({ o: "12 12", up, op: V.op.dong });
  return { ...bp, vd: dong("duoi"), nt: { o: "12 12", up: "tren", r: quet }, nd: { o: "12 12", up: "duoi", r: quet },
    // Tâm ngắm: nửa dưới chỉ có lúc vạch đã rút, vẽ nối từ hai đầu nửa trên.
    tam: { o: "12 12", up: "tren", d: `0L 1, ${u}L 1, ${u + 90}O 0, ${v}L 0, ${v + 32}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v + 32}L 1, ${v + 33}L 0` },
    dia: { o: "12 12", up: "tren", op: `0L 0, 60L 0, 61L 1, ${v + 60}L 1, ${v + 61}L 0` }, khet: V.khe("12 12", "tren") };
};
const vongTam = (c) => net("tren", cung(3, 135, 315), c) + net("tam", cung(3, 135, 45), c, AN) + net("tam", cung(3, -45, 45), c, AN);
const DIA = "M12 8a4 4 0 0 1 0 8a4 4 0 0 1 0-8Z", datTam = (c) => mang("tren", "M14.8284 9.1716A4 4 0 1 0 9.1716 14.8284Z", c) + khoet(dai("khet", -0.6, 7), mang("dia", DIA, c, AN), "t");
// Bản Fill lúc nghỉ: nửa dưới của hình gốc (đầu cắt chéo song song vạch).
const DUOIT = "M21.6147 11C21.4907 9.7973 21.132 8.6667 20.6067 7.636L19.1067 9.136C19.4653 10.0213 19.6667 10.9867 19.6667 12C19.6667 16.2267 16.2267 19.6667 12 19.6667C10.9867 19.6667 10.0213 19.464 9.136 19.1067L7.636 20.6067C8.668 21.132 9.7973 21.4907 11 21.6147C11.6667 21.68 12.3333 21.68 13 21.6147C17.5333 21.1467 21.1467 17.5333 21.6147 13C21.68 12.3333 21.68 11.6667 21.6147 11Z";
const lo = (p) => den(p, "M12 9a3 3 0 0 1 0 6a3 3 0 0 1 0-6Z");
export default {
  y: "Vạch rút về góc cho tâm ngắm liền lại, bốn vạch ngắm đảo qua đảo lại để dò rồi cả vòng co vào khoá mục tiêu, vạch chém phập xuống, nửa dưới văng lệch ra rồi khớp về",
  spec: spec(DUR, doNgam(DUR, { a: 345, b: 440, khoa: [235, 340], co: 0.88, ra: 1.15, xoay: 9 }, "20L 0, 125G 16, 255S -26, 345G 3, 400G 0"), { tron: true }),
  ve: {
    outline: vong(8.6667) + vach4([1.3333, 3.3333]) + vongTam(2) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(lo("tren"), mang("tren", nuaDia(8.6667, -1), 2), "a"), khoet(KHE + lo("duoi"), mang("duoi", nuaDia(8.6667, 1), 2), "b")) + vong(8.6667) + vach4([1.3333, 3.3333]) + vongTam(1) + net("vach", VACH),
    fill: net("tren", cung(8.6667, 135, 315)) + mang("yen", DUOIT) + khoet(KHE, net("vd", cung(8.6667, -45, 135), 1, AN), "b") + vach4([1.3333, 3.3333]) + datTam(2) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, mang("tren", nuaDia(10.6667, -1), 2), khoet(KHE, mang("duoi", nuaDia(10.6667, 1), 2), "b")) + vach4([1.3333, 3.3333]) + datTam(1) + net("vach", VACH),
  },
};
