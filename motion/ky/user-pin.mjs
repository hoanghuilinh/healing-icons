import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
/** Người có nét vai biết rụt đầu nét lại nhường chỗ dấu (hai bản nét). vai: nét vai của hình gốc; than: nét vai trừ đoạn đầu; dau: đoạn đầu, vẽ từ thân ra. Lúc nghỉ là nét gốc liền mạch, lúc động mới đổi sang hai đoạn. */
export const nguoiRut = ({ vai, than, dau, ho }, ve) => Object.fromEntries(Object.entries(nguoi({ vai, ho }, ve)).map(([s, h]) => [s, /fill/.test(s) ? h : h.replace('data-part="vai"', 'data-part="yen"') + net("vain", than, 1, AN) + net("ven", dau, 1, AN)]));
/** Các bộ phận vai đi với nguoiRut. d: đầu nét rụt lại bao nhiêu phần đoạn đầu; co: chuyển động riêng của vai. */
export const vaiRut = (dur, d, co = {}) => {
  const v = { o: "9 17", up: "than", ...co }, op = `0L 1, ${dur - 1.2}L 1, ${dur - 0.6}L 0`;
  return { vai: v, vain: { ...v, op }, ven: { ...v, d, op }, yen: { o: "9 17", op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` } };
};
// Dấu ghim dùng chung cho users-pin: mũi ghim ở (x, y); hai bản nét và hai bản tô có mũi lệch nhau chút ít như hình gốc.
export const GHIM = (x, y) => `M${x} ${y}c0 0-2.75-1.509-2.75-3.75c0-1.519 1.231-2.75 2.75-2.75s2.75 1.231 2.75 2.75c0 2.241-2.75 3.75-2.75 3.75Z`;
export const GHIMT = (x, y) => `M${x} ${y - 7.2632}c-1.9297 0-3.5 1.5703-3.5 3.5c0 2.6543 3.0107 4.3369 3.1396 4.4072c.1123 .0615 .2363 .0928 .3604 .0928s.248-.0312 .3604-.0928c.1289-.0703 3.1396-1.7529 3.1396-4.4072c0-1.9297-1.5703-3.5-3.5-3.5Z`;
const CHAM = (x, y, r) => `M${x} ${y - 3.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}Z`;
/** Hình ghim ở từng style. */
export const veGhim = (x, y, c, s) => /fill/.test(s)
  ? khoet(den("ghim", CHAM(x, y - 0.0132, 1)), mang("ghim", GHIMT(x, y), c), "g")
  : (s === "outline-duo" ? mang("ghim", GHIM(x, y), 2, 'opacity=".3"') : "") + net("ghim", GHIM(x, y), c) + mang("ghim", CHAM(x, y, 0.75), c);
/** Khoảng hở 1,5 quanh ghim; bot: hẹp lại bao nhiêu. */
export const hoGhim = (x, y, part = "ghim", bot = 0) => den(part, GHIMT(x, y), `stroke="#000" stroke-width="${3 - 2 * bot}" stroke-linejoin="round"`);
/** Ghim nhấc lên ngả ra, cắm phập xuống lúc T, bẹp trên mũi rồi rung quanh mũi, tắt dần. cao: độ cao nhấc lên. */
export const camGhim = (dur, x, y, T = 350, { cao = 2.5, phai = 17.88 } = {}) => {
  const ty = track("ty", `190O ${-cao}, 232L ${-cao}, ${T}F 0`, dur), r = track("r", `190O 11, 232L 11, ${T}F 0, ${T + 65}O -6.5, ${T + 165}S 6.5, ${T + 265}S -3, ${T + 365}S 0`, dur);
  const sx = track("sx", `190O .97, 232L .97, ${T - 40}F .94, ${T}L 1, ${T + 45}O 1.06, ${T + 175}G .98, ${T + 285}G 1`, dur), sy = track("sy", `190O 1.03, 232L 1.03, ${T - 40}F 1.08, ${T}L 1, ${T + 45}O .88, ${T + 175}G 1.03, ${T + 285}G 1`, dur);
  // Đầu ghim tròn sát mép phải: nghiêng ra bao nhiêu thì mũi lùi vào bấy nhiêu.
  return khung(dur, `${x} ${y}`, undefined, (t) => { const g = tai(r, t), a = tai(sx, t), b = tai(sy, t); return { r: g, sx: a, sy: b, ty: tai(ty, t), tx: -Math.max(0, x + 3.763 * b * Math.sin((g * Math.PI) / 180) + 3.5 * a - phai) }; }, [T]);
};
const DUR = 900, T = 350, X = 14.25, Y = 17;
const THAN = { ty: `${T}L 0, 445O -.78, 485L -.78, 620G .14, 760G 0`, r: `${T}L 0, 445O -3, 485L -3, 640G .8, 780G 0`, tx: `${T}L 0, 405O -.25, 485L -.25, 640G 0` };
// Ba lỗ khoét nằm đều giữa chỗ khuyết sẵn của vai và ghim (dáng lấy theo tỉ lệ f), để mép vai liền một đường lúc ghim nhấc lên hay lún xuống.
const GHIMD = camGhim(DUR, X, Y, T), so = (o) => Object.fromEntries(["r", "tx", "ty", "sx", "sy"].map((k) => [k, o[k] ? track(k, o[k], DUR) : [[0, /^s/.test(k) ? 1 : 0, null]]]));
const [tG, tN] = [GHIMD, THAN].map(so), giua = (f) => khung(DUR, `${X} ${Y}`, undefined, (t) => {
  const v = (tr, k) => tai(tr[k], t), g = (v(tN, "r") * Math.PI) / 180, dx = X - 9, n = { r: v(tN, "r"), tx: v(tN, "tx") + dx * (Math.cos(g) - 1), ty: v(tN, "ty") + dx * Math.sin(g), sx: 1, sy: 1 };
  const p = Object.fromEntries(Object.keys(n).map((k) => [k, n[k] + (v(tG, k) - n[k]) * f]));
  // Càng gần ghim càng rộng bằng khoảng hở của ghim, chỉ khi ghim đã rời vai, để chỗ nối không thành bậc.
  const e = 0.034 * f * Math.min(1, Math.hypot(v(tG, "tx") - n.tx, v(tG, "ty") - n.ty) / 0.6);
  return { ...p, sx: p.sx * (1 + e), sy: p.sy * (1 + e), ty: p.ty + 3.763 * e };
}, [T]);
export default {
  y: "Ghim nhấc bổng lên ngả ra rồi cắm phập xuống, đất rung hất người nảy thẳng lên, đầu nảy trễ hơn vai, ghim còn rung quanh mũi một lúc rồi đứng yên",
  spec: spec(DUR, {
    ghim: GHIMD,
    noi1: giua(0.25), noi2: giua(0.5), noi3: giua(0.75),
    than: { o: "9 17", ...THAN },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, `60L 0, 170G .3, 250L .3, ${T}G 0`),
    mat: { o: "9 4.5", up: "than", ty: `${T}L 0, 415O .24, 520G -.15, 550L -.15, 680G .3, 830G 0`, tx: `${T}L 0, 415O 0, 540G .55, 575L .55, 740G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M9.66501 9.79489C9.44691 9.76779 9.2259 9.75049 9 9.75049C6.449 9.75049 4.26098 11.2805 3.29098 13.4705C2.92598 14.2955 3.378 15.2444 4.238 15.5154C5.463 15.9014 7.084 16.2495 9 16.2495C9.1093 16.2495 9.2097 16.2402 9.3147 16.2358",
    than: "M7.6627 9.8941C5.7008 10.3227 4.0864 11.6747 3.291 13.4705C2.92598 14.2955 3.378 15.2444 4.238 15.5154C5.463 15.9014 7.084 16.2495 9 16.2495C9.1093 16.2495 9.2097 16.2402 9.3147 16.2358",
    dau: "M7.6627 9.8941C8.0934 9.8001 8.5408 9.7505 9 9.7505C9.2259 9.7505 9.4469 9.7678 9.665 9.7949",
    ho: hoGhim(X, Y) + ["vai", "noi1", "noi2", "noi3"].map((p) => hoGhim(X, Y, p, 0.12)).join(""),
  }, (c, s) => veGhim(X, Y, c, s)),
};
