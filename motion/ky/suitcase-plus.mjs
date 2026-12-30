import { spec, net, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { vali } from "./suitcase-refresh.mjs";
/** Dáng nằm giữa vali và dấu (w: phần đường đi từ vali tới dấu), để góc khuyết của vali nối vào khoảng hở của dấu không gãy bậc.
 * c: tâm dấu; vali_, dau: bộ phận viết bằng track chữ { o, r, k, tx, ty }, hoặc { o, f: (t) => ({ r, k, tx, ty }) } tính sẵn quanh gốc o. */
export const giuaDang = (dur, c, vali_, dau, w) => {
  const doi = ({ o, f, r = "0L 0", k = "0L 0", tx = "0L 0", ty = "0L 0" }) => {
    const [ox, oy] = o.split(" ").map(Number), [R, K, X, Y] = [r, k, tx, ty].map((s) => doc(s, dur)), g = f ?? ((t) => ({ r: R(t), k: K(t), tx: X(t), ty: Y(t) }));
    return (t) => { const q = g(t), a = ((q.r ?? 0) * Math.PI) / 180, y = c[1] - oy, x0 = c[0] - ox, x = x0 + y * Math.tan(((q.k ?? 0) * Math.PI) / 180); return [q.r ?? 0, q.k ?? 0, x * Math.cos(a) - y * Math.sin(a) - x0 + q.tx, x * Math.sin(a) + y * Math.cos(a) - y + q.ty]; };
  };
  const A = doi(vali_), B = doi(dau);
  return khung(dur, c.join(" "), undefined, (t) => { const b = B(t), [r, k, tx, ty] = A(t).map((a, i) => a + (b[i] - a) * w); return { r, k, tx, ty }; });
};

const CONG = "M13.25 12.25V17.25M15.75 14.75H10.75", DUR = 900, T = 235;
// Đầu nét vai phải của vali ở ngay trên bên phải dấu: bốn cánh càng chéo thì dấu càng nép xuống trái để khỏi quệt.
const XOAY = "155G -22, 175L -22, 390S 95, 435G 96, 560G 88.5, 700G 90", TOD = "0L 1, 155G .85, 175L .85, 330S 1.02, 400G 1.06, 445G 1.06, 580G .97, 720G 1";
const [X, S] = [XOAY, TOD].map((s) => doc(s, DUR)), rad = Math.PI / 180;
const NEP = doc(`${T}L 0, 370G .05, 450L .05, 600G 0`, DUR);
const CON = (t) => { const g = X(t) * rad, s = S(t), vuon = s * (2.5 * Math.max(Math.abs(Math.cos(g)), Math.abs(Math.sin(g))) + 0.75), n = Math.sin(2 * g) ** 2, yen = t < 0.5 || t > DUR - 1; return { tx: -0.7 * n - NEP(t), ty: yen ? 0 : Math.min(0.5 * n, 17.87 - 14.75 - vuon) }; };
// Vali bị hất tung theo một vòng cung: góc phải bật lên trước, sang đỉnh thì góc trái lên theo, rồi đáp phẳng một lần, nhún nhẹ trên đáy (sy quanh tâm nên ty bù cho đáy đứng yên).
const THAN = { o: "9 10", r: `${T}L 0, ${T + 85}O -4, ${T + 215}S 5.5, ${T + 335}S 0`, tx: `${T}L 0, ${T + 170}G -.4, ${T + 335}S 0`, ty: `${T}L 0, ${T + 140}O -.85, ${T + 335}S .06, ${T + 385}O .36, ${T + 510}G 0`, sy: `${T + 325}L 1, ${T + 385}O .94, ${T + 510}G 1` };
const NUA = [1, 2, 3], TRON = "M13.25 11.65a3.1 3.1 0 1 0 0 6.2a3.1 3.1 0 1 0 0-6.2";
// Đĩa trơn (dia) nở theo dấu lúc xoay, che các khía giữa bốn cánh để mép vali không gồ ghề; lúc nghỉ nằm lọt trong chỗ khuyết.
const HO = [["cong", 4.2], ...NUA.map((i) => [`ho${i}`, 4.1])].map(([p, w]) => netDen(p, CONG, w)).join("") + den("dia", TRON);
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi xoay bật một phần tư vòng, cánh dấu hất vali tung lên một vòng cung: góc phải bật trước, góc trái theo sau, rồi vali đáp phẳng nhún nhẹ và quai bật lên",
  spec: spec(DUR, {
    cong: { ...khung(DUR, "13.25 14.75", undefined, CON, [1, DUR - 2, DUR - 0.9]), deu: 90, r: XOAY, s: TOD },
    ...Object.fromEntries(NUA.map((i) => [`ho${i}`, giuaDang(DUR, [13.25, 14.75], THAN, { o: "13.25 14.75", f: CON }, i / 4)])),
    dia: { o: "13.25 14.75", up: "ho2", s: `185L 1, 265S 1.52, 330S 1.57, 460L 1.57, 630G 1` },
    than: THAN,
    quai: { o: "9 4", up: "than", ty: `${T}L 0, ${T + 110}O .7, ${T + 200}L .65, ${T + 325}S .1, ${T + 390}O .5, ${T + 520}G -.2, ${T + 625}G 0` },
  }, { tron: true }),
  ve: vali({
    mep: [11.8071, 7.7959], ho: HO, hoN: HO,
    nen: "M14 4.75H3.75C2.6454 4.75 1.75 5.645 1.75 6.75V13C1.75 14.105 2.6454 15 3.75 15L8.5176 15.0647C8.5085 14.9827 8.5 14.834 8.5 14.75C8.5 13.507 9.5074 12.5 10.75 12.5H11V12.25C11 11.007 12.0074 10 13.25 10C14.3903 10 15.3772 10.8481 15.5319 11.9484C15.5458 12.0471 15.5902 12.0745 15.653 12.0941L15.8059 12.1176L15.75 11.9683C15.8345 11.9683 15.9179 11.9733 16 11.9823V6.74988C16 5.64488 15.1046 4.75 14 4.75Z",
    to: "M8.881 16C8.641 15.642 8.5 15.212 8.5 14.75C8.5 13.509 9.509 12.5 10.75 12.5H11V12.25C11 11.009 12.009 10 13.25 10C14.491 10 15.5 11.009 15.5 12.25V12.5H15.75C16.212 12.5 16.642 12.641 17 12.881V",
  }, (c) => net("cong", CONG, c)),
};
