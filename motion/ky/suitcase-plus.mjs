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

const CONG = "M17.6667 16.3333V23M21 19.6667H14.3333", DUR = 900, T = 235;
// Đầu nét vai phải của vali ở ngay trên bên phải dấu: bốn cánh càng chéo thì dấu càng nép xuống trái để khỏi quệt.
const XOAY = "155G -22, 175L -22, 390S 95, 435G 96, 560G 88.5, 700G 90", TOD = "0L 1, 155G .85, 175L .85, 330S 1.02, 400G 1.06, 445G 1.06, 580G .97, 720G 1";
const [X, S] = [XOAY, TOD].map((s) => doc(s, DUR)), rad = Math.PI / 180;
const NEP = doc(`${T}L 0, 370G .0667, 450L .0667, 600G 0`, DUR);
const CON = (t) => { const g = X(t) * rad, s = S(t), vuon = s * (3.3333 * Math.max(Math.abs(Math.cos(g)), Math.abs(Math.sin(g))) + 1), n = Math.sin(2 * g) ** 2, yen = t < 0.5 || t > DUR - 1; return { tx: -0.9333 * n - NEP(t), ty: yen ? 0 : Math.min(0.6667 * n, 23.8267 - 19.6667 - vuon) }; };
// Vali bị hất tung theo một vòng cung: góc phải bật lên trước, sang đỉnh thì góc trái lên theo, rồi đáp phẳng một lần, nhún nhẹ trên đáy (sy quanh tâm nên ty bù cho đáy đứng yên).
const THAN = { o: "12 13.3333", r: `${T}L 0, ${T + 85}O -4, ${T + 215}S 5.5, ${T + 335}S 0`, tx: `${T}L 0, ${T + 170}G -.5333, ${T + 335}S 0`, ty: `${T}L 0, ${T + 140}O -1.1333, ${T + 335}S .08, ${T + 385}O .48, ${T + 510}G 0`, sy: `${T + 325}L 1, ${T + 385}O .94, ${T + 510}G 1` };
const NUA = [1, 2, 3], TRON = "M17.6667 15.5333a4.1333 4.1333 0 1 0 0 8.2667a4.1333 4.1333 0 1 0 0-8.2667";
// Đĩa trơn (dia) nở theo dấu lúc xoay, che các khía giữa bốn cánh để mép vali không gồ ghề; lúc nghỉ nằm lọt trong chỗ khuyết.
const HO = [["cong", 5.6], ...NUA.map((i) => [`ho${i}`, 5.4667])].map(([p, w]) => netDen(p, CONG, w)).join("") + den("dia", TRON);
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi xoay bật một phần tư vòng, cánh dấu hất vali tung lên một vòng cung: góc phải bật trước, góc trái theo sau, rồi vali đáp phẳng nhún nhẹ và quai bật lên",
  spec: spec(DUR, {
    cong: { ...khung(DUR, "17.6667 19.6667", undefined, CON, [1, DUR - 2, DUR - 0.9]), deu: 90, r: XOAY, s: TOD },
    ...Object.fromEntries(NUA.map((i) => [`ho${i}`, giuaDang(DUR, [17.6667, 19.6667], THAN, { o: "17.6667 19.6667", f: CON }, i / 4)])),
    dia: { o: "17.6667 19.6667", up: "ho2", s: `185L 1, 265S 1.52, 330S 1.57, 460L 1.57, 630G 1` },
    than: THAN,
    quai: { o: "12 5.3333", up: "than", ty: `${T}L 0, ${T + 110}O .9333, ${T + 200}L .8667, ${T + 325}S .1333, ${T + 390}O .6667, ${T + 520}G -.2667, ${T + 625}G 0` },
  }, { tron: true }),
  ve: vali({
    mep: [15.7428, 10.3945], ho: HO, hoN: HO,
    nen: "M18.6667 6.3333H5C3.5272 6.3333 2.3333 7.5267 2.3333 9V17.3333C2.3333 18.8067 3.5272 20 5 20L11.3568 20.0863C11.3447 19.9769 11.3333 19.7787 11.3333 19.6667C11.3333 18.0093 12.6765 16.6667 14.3333 16.6667H14.6667V16.3333C14.6667 14.676 16.0099 13.3333 17.6667 13.3333C19.1871 13.3333 20.5029 14.4641 20.7092 15.9312C20.7277 16.0628 20.7869 16.0993 20.8707 16.1255L21.0745 16.1568L21 15.9577C21.1127 15.9577 21.2239 15.9644 21.3333 15.9764V8.9998C21.3333 7.5265 20.1395 6.3333 18.6667 6.3333Z",
    to: "M11.8413 21.3333C11.5213 20.856 11.3333 20.2827 11.3333 19.6667C11.3333 18.012 12.6787 16.6667 14.3333 16.6667H14.6667V16.3333C14.6667 14.6787 16.012 13.3333 17.6667 13.3333C19.3213 13.3333 20.6667 14.6787 20.6667 16.3333V16.6667H21C21.616 16.6667 22.1893 16.8547 22.6667 17.1747V",
  }, (c) => net("cong", CONG, c)),
};
