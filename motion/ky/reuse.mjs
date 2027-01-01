import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nacTheo } from "./redo-2.mjs";
const so = (n) => +n.toFixed(2), RAD = Math.PI / 180, R = 2.6667;
const cong = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], huong = (g) => [Math.cos(g * RAD), Math.sin(g * RAD)], doi = ([x, y]) => [24 - x, 24 - y];
/** Hình thoi của thùng: gap là góc mỗi cạnh ngả (độ; dương: dẹt theo đường chéo trên trái xuống dưới phải), co: cạnh dài bao nhiêu lần. */
const goc = (canh, gap, co) => { const S = canh * co, a = huong(gap), b = [a[1], a[0]], n = (S / 2) * (a[0] + a[1]); return { S, a, b, C: [12 - n, 12 - n], T: R / Math.tan((45 - gap) * RAD) }; };
// Viết đường bằng bước tương đối, hai số lẻ, cho nhẹ.
const gonSo = (x) => `${so(x)}`.replace(/^(-?)0\./, "$1."), cap = (...V) => V.reduce((s, x) => { const g = gonSo(x); return s + (s && g[0] !== "-" ? " " : "") + g; }, "");
const ve = (D, kin) => { let x = 0, y = 0; return D.map(([k, p, r]) => { const X = so(p[0]), Y = so(p[1]), o = (k === "M" && !x ? "M" : k.toLowerCase()) + (r ? `${gonSo(r)} ${gonSo(r)} 0 0 1 ` : "") + cap(X - x, Y - y); x = X; y = Y; return o; }).join("") + (kin ? "Z" : ""); };
const khuc = (gap, mui, co, dao) => {
  const { a, b, C, T, S } = goc(16.6667, gap, co), D = dao ? doi : (p) => p, f = S / 16.6667, dinh = cong(C, a, 13.6667 * f + mui), canh = (g) => D(cong(dinh, huong(gap + g), 3.7712));
  return ve([["M", D(cong(C, b, 14 * f))], ["L", D(cong(C, b, T))], ["A", D(cong(C, a, T)), R], ["L", D(dinh)], ["M", canh(-135)], ["L", D(dinh)], ["L", canh(135)]]);
};
const long = (gap, co) => {
  // Hai góc tù (chỗ hở cạnh đầu mũi) bo rộng dần khi thùng dẹt, để nền không thò ra ngoài.
  const { a, b, C, T, S } = goc(16, gap, co), Q = (k, l) => cong(cong(C, a, k), b, l), r = R + (gap > 0 ? 0.3 : -0.1) * gap, U = r / Math.tan((45 + gap) * RAD);
  return ve([["M", Q(0, T)], ["A", Q(T, 0), R], ["L", Q(S - U, 0)], ["A", Q(S, U), r], ["L", Q(S, S - T)], ["A", Q(S - T, S), R], ["L", Q(U, S)], ["A", Q(0, S - U), r]], 1);
};
/** Gom các khung hình thành ít nấc: at(t) là bộ số lúc t, nghi là bộ số lúc nghỉ, lech(p, q) là hai bộ số lệch nhau bao nhiêu đơn vị. yen: mức lệch cho phép lúc gần đứng yên (nhỏ thì lúc lắng không giật về chỗ). Trả { parts, nac: [bộ số...] } như nacTheo. */
export const gomNac = (dur, at, nghi, lech, dau, sai = 0.32, yen = sai) => {
  const N = [nghi], F = Array.from({ length: Math.round(dur * 0.06) + 1 }, (_, i) => (i * 50) / 3), toc = (t) => lech(at(Math.max(0, t - 50 / 3)), at(Math.min(dur, t + 50 / 3))) / 2;
  // Chạy nhanh thì mắt không thấy lệch: gom lúc chậm trước, lúc nhanh cho lệch thêm.
  F.map((t) => [t, toc(t)]).sort((p, q) => p[1] - q[1]).forEach(([t, v]) => { const x = at(t); if (!N.some((n) => lech(n, x) <= Math.min(0.6, (v < 0.3 ? yen : sai) + 0.35 * v))) N.push(x); });
  const Z = nacTheo(dur, (t) => { const x = at(t), i = N.indexOf(N.reduce((p, q) => (lech(q, x) < lech(p, x) ? q : p))); return i ? `${i}` : ""; }, dau);
  return { parts: Z.parts, nac: Z.nac.map((k) => N[+k]) };
};
/** gap, mui, co: dãy mốc góc gập, đầu mũi vươn (dương) hay thụt, cỡ cạnh. Mỗi khung hình hiện đúng một nấc vẽ sẵn nên nét luôn dày 2, góc luôn bo đều. */
export const gapThung = (dur, { gap, mui, co = "1L 1", root }, sai, yen) => {
  const G = doc("tx", gap, dur), M = doc("tx", mui, dur), K = doc("s", co, dur);
  const Z = gomNac(dur, (t) => [G(t), M(t), K(t)], [0, 0, 1], (p, q) => Math.max(0.2 * Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), 11 * Math.abs(p[2] - q[2])), "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ...(root ? { root } : {}), ...Z.parts }, { tron: true }) };
};
const NHOM = (c, d) => net("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + d + "</g>";
const TREN = ["M14.6667 6.3333 17.3333 3.6667 14.6667 1", "M17 3.6667H6.3333C4.86 3.6667 3.6667 4.8667 3.6667 6.3333V17.6667"], DUOI = ["M9.3333 17.6667 6.6667 20.3333 9.3333 23", "M7 20.3333H17.6667C19.14 20.3333 20.3333 19.1333 20.3333 17.6667V6.3333"];
const FD = "M20.3335 5.3333C19.7813 5.3333 19.3335 5.7812 19.3335 6.3333V17.6667C19.3335 18.586 18.5861 19.3333 17.6668 19.3333H9.0807L10.0403 18.3737C10.431 17.9831 10.431 17.3503 10.0403 16.9597 9.6497 16.5692 9.0169 16.5691 8.6263 16.9597L5.9597 19.6264C5.569 20.0171 5.569 20.6499 5.9597 21.0404L8.6263 23.7071C8.8217 23.9024 9.0775 24 9.3334 24 9.5893 24 9.8451 23.9024 10.0405 23.7071 10.4311 23.3164 10.4311 22.6836 10.0405 22.2931L9.0809 21.3335H17.6668C19.6889 21.3335 21.3335 19.6889 21.3335 17.6668V6.3335C21.3335 5.7814 20.8856 5.3333 20.3335 5.3333Z", FT = "M18.0404 2.9597 15.3737.293C14.9831-.0977 14.3503-.0977 13.9597.293 13.5692.6837 13.5691 1.3164 13.9597 1.7069L14.9193 2.6665H6.3333C4.3112 2.6665 2.6667 4.3111 2.6667 6.3332V17.6665C2.6667 18.2187 3.1145 18.6665 3.6667 18.6665 4.2188 18.6665 4.6667 18.2187 4.6667 17.6665V6.3332C4.6667 5.4139 5.414 4.6665 6.3333 4.6665H14.9193L13.9597 5.6262C13.5691 6.0168 13.5691 6.6497 13.9597 7.0402 14.1551 7.2356 14.4109 7.333 14.6668 7.333 14.9227 7.333 15.1785 7.2356 15.3739 7.0402L18.0405 4.3736C18.4312 3.9829 18.4311 3.3502 18.0404 2.9597Z";
const NEN = "M17.3333 4H6.6667C5.1939 4 4 5.2 4 6.6667V17.3333C4 18.8 5.1939 20 6.6667 20H17.3333C18.8061 20 20 18.8 20 17.3333V6.6667C20 5.2 18.8061 4 17.3333 4Z";
export const veThung = (nac) => {
  const nua = (c, ...D) => NHOM(c, nac.map((k, i) => `<path data-part="n${i}" d="${D.map((dao) => khuc(...k, dao)).join("")}" ${AN}/>`).join("")), yen = (D, c) => D.map((d) => net("ny", d, c)).join("");
  return {
    outline: yen(DUOI, 2) + yen(TREN, 1) + nua(2, 1) + nua(1, 0), "outline-duo": mo(0.3, mang("ny", NEN, 2), ...nac.map(([g, , co], i) => mang("n" + i, long(g, co), 2, AN))) + yen(DUOI, 1) + yen(TREN, 1) + nua(1, 1, 0),
    fill: mang("ny", FD, 2) + mang("ny", FT) + nua(2, 1) + nua(1, 0), "fill-duo": mo(0.4, mang("ny", FD, 2), nua(2, 1)) + mang("ny", FT) + nua(1, 0),
  };
};
const DUR = 900, B = gapThung(DUR, {
  gap: "266.667S 24, 316.667L 24, 483.333F -4, 516.667L -4, 633.333S 3, 750S 0", mui: "266.667S -2.6, 433.333L -2.6, 566.667O 1, 616.667L 1, 750S 0", co: "266.667S .95, 316.667L .95, 483.333F .95, 516.667L .95, 650S 1",
});
export default {
  y: "Gấp thùng giấy: khung vuông xẹp xiên thành hình thoi dẹt, hai mũi tên thụt vào, rồi thùng dựng phắt lên vuông vắn căng cạnh, hai mũi bật vọt ra ở đúng lúc căng rồi về chỗ",
  spec: B.spec, ve: veThung(B.nac),
};
