import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
/** Người có nét vai biết rụt đầu nét lại nhường chỗ dấu (hai bản nét). vai: nét vai của hình gốc; than: nét vai trừ đoạn đầu; dau: đoạn đầu, vẽ từ thân ra. Lúc nghỉ là nét gốc liền mạch, lúc động mới đổi sang hai đoạn. */
export const nguoiRut = ({ vai, than, dau, ho }, ve) => Object.fromEntries(Object.entries(nguoi({ vai, ho }, ve)).map(([s, h]) => [s, /fill/.test(s) ? h : h.replace('data-part="vai"', 'data-part="yen"') + net("vain", than, 1, AN) + net("ven", dau, 1, AN)]));
/** Các bộ phận vai đi với nguoiRut. d: đầu nét rụt lại bao nhiêu phần đoạn đầu; co: chuyển động riêng của vai. */
export const vaiRut = (dur, d, co = {}) => {
  const v = { o: "12 22.6667", up: "than", ...co }, op = `0L 1, ${dur - 1.2}L 1, ${dur - 0.6}L 0`;
  return { vai: v, vain: { ...v, op }, ven: { ...v, d, op }, yen: { o: "12 22.6667", op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` } };
};
// Dấu ghim dùng chung cho users-pin: mũi ghim ở (x, y); hai bản nét và hai bản tô có mũi lệch nhau chút ít như hình gốc.
export const GHIM = (x, y) => `M${x} ${y}c0 0-3.6667-2.012-3.6667-5c0-2.0253 1.6413-3.6667 3.6667-3.6667s3.6667 1.6413 3.6667 3.6667c0 2.988-3.6667 5-3.6667 5Z`;
export const GHIMT = (x, y) => `M${x} ${y - 9.6843}c-2.5729 0-4.6667 2.0937-4.6667 4.6667c0 3.5391 4.0143 5.7825 4.1861 5.8763c.1497 .082 .3151 .1237 .4805 .1237s.3307-.0416 .4805-.1237c.1719-.0937 4.1861-2.3372 4.1861-5.8763c0-2.5729-2.0937-4.6667-4.6667-4.6667Z`;
const CHAM = (x, y, r) => `M${x} ${y - 5 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}Z`;
/** Hình ghim ở từng style. */
export const veGhim = (x, y, c, s) => /fill/.test(s)
  ? khoet(den("ghim", CHAM(x, y - 0.0176, 1.3333)), mang("ghim", GHIMT(x, y), c), "g")
  : (s === "outline-duo" ? mang("ghim", GHIM(x, y), 2, 'opacity=".3"') : "") + net("ghim", GHIM(x, y), c) + mang("ghim", CHAM(x, y, 1), c);
/** Khoảng hở 1,5 quanh ghim; bot: hẹp lại bao nhiêu. */
export const hoGhim = (x, y, part = "ghim", bot = 0) => den(part, GHIMT(x, y), `stroke="#000" stroke-width="${4 - 2 * bot}" stroke-linejoin="round"`);
/** Ghim nhấc lên ngả ra, cắm phập xuống lúc T, bẹp trên mũi rồi rung quanh mũi, tắt dần. cao: độ cao nhấc lên. */
export const camGhim = (dur, x, y, T = 350, { cao = 3.3333, phai = 23.84 } = {}) => {
  const ty = track("ty", `190O ${-cao}, 232L ${-cao}, ${T}F 0`, dur), r = track("r", `190O 11, 232L 11, ${T}F 0, ${T + 65}O -6.5, ${T + 165}S 6.5, ${T + 265}S -3, ${T + 365}S 0`, dur);
  const sx = track("sx", `190O .97, 232L .97, ${T - 40}F .94, ${T}L 1, ${T + 45}O 1.06, ${T + 175}G .98, ${T + 285}G 1`, dur), sy = track("sy", `190O 1.03, 232L 1.03, ${T - 40}F 1.08, ${T}L 1, ${T + 45}O .88, ${T + 175}G 1.03, ${T + 285}G 1`, dur);
  // Đầu ghim tròn sát mép phải: nghiêng ra bao nhiêu thì mũi lùi vào bấy nhiêu.
  return khung(dur, `${x} ${y}`, undefined, (t) => { const g = tai(r, t), a = tai(sx, t), b = tai(sy, t); return { r: g, sx: a, sy: b, ty: tai(ty, t), tx: -Math.max(0, x + 5.0173 * b * Math.sin((g * Math.PI) / 180) + 4.6667 * a - phai) }; }, [T]);
};
const DUR = 900, T = 350, X = 19, Y = 22.6667;
const THAN = { ty: `${T}L 0, 445O -1.04, 485L -1.04, 620G .1867, 760G 0`, r: `${T}L 0, 445O -3, 485L -3, 640G .8, 780G 0`, tx: `${T}L 0, 405O -.3333, 485L -.3333, 640G 0` };
// Ba lỗ khoét nằm đều giữa chỗ khuyết sẵn của vai và ghim (dáng lấy theo tỉ lệ f), để mép vai liền một đường lúc ghim nhấc lên hay lún xuống.
const GHIMD = camGhim(DUR, X, Y, T), so = (o) => Object.fromEntries(["r", "tx", "ty", "sx", "sy"].map((k) => [k, o[k] ? track(k, o[k], DUR) : [[0, /^s/.test(k) ? 1 : 0, null]]]));
const [tG, tN] = [GHIMD, THAN].map(so), giua = (f) => khung(DUR, `${X} ${Y}`, undefined, (t) => {
  const v = (tr, k) => tai(tr[k], t), g = (v(tN, "r") * Math.PI) / 180, dx = X - 12, n = { r: v(tN, "r"), tx: v(tN, "tx") + dx * (Math.cos(g) - 1), ty: v(tN, "ty") + dx * Math.sin(g), sx: 1, sy: 1 };
  const p = Object.fromEntries(Object.keys(n).map((k) => [k, n[k] + (v(tG, k) - n[k]) * f]));
  // Càng gần ghim càng rộng bằng khoảng hở của ghim, chỉ khi ghim đã rời vai, để chỗ nối không thành bậc.
  const e = 0.034 * f * Math.min(1, Math.hypot(v(tG, "tx") - n.tx, v(tG, "ty") - n.ty) / 0.8);
  return { ...p, sx: p.sx * (1 + e), sy: p.sy * (1 + e), ty: p.ty + 5.0173 * e };
}, [T]);
export default {
  y: "Ghim nhấc bổng lên ngả ra rồi cắm phập xuống, đất rung hất người nảy thẳng lên, đầu nảy trễ hơn vai, ghim còn rung quanh mũi một lúc rồi đứng yên",
  spec: spec(DUR, {
    ghim: GHIMD,
    noi1: giua(0.25), noi2: giua(0.5), noi3: giua(0.75),
    than: { o: "12 22.6667", ...THAN },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, `60L 0, 170G .3, 250L .3, ${T}G 0`),
    mat: { o: "12 6", up: "than", ty: `${T}L 0, 415O .32, 520G -.2, 550L -.2, 680G .4, 830G 0`, tx: `${T}L 0, 415O 0, 540G .7333, 575L .7333, 740G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M12.8867 13.0599C12.5959 13.0237 12.3012 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.284 21.2019 9.4453 21.666 12 21.666C12.1457 21.666 12.2796 21.6536 12.4196 21.6477",
    than: "M10.2169 13.1921C7.6011 13.7636 5.4485 15.5663 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.284 21.2019 9.4453 21.666 12 21.666C12.1457 21.666 12.2796 21.6536 12.4196 21.6477",
    dau: "M10.2169 13.1921C10.7912 13.0668 11.3877 13.0007 12 13.0007C12.3012 13.0007 12.5959 13.0237 12.8867 13.0599",
    ho: hoGhim(X, Y) + ["vai", "noi1", "noi2", "noi3"].map((p) => hoGhim(X, Y, p, 0.16)).join(""),
  }, (c, s) => veGhim(X, Y, c, s)),
};
