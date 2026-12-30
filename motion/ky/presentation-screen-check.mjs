import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// ---- Thân bảng thuyết trình dùng chung cho các presentation-screen-*: tấm bảng ("bang"), núm trên đỉnh ("kim"), hai chân ("c1", "c2"; lúc nghỉ là "n1", "n2"). ----
const SAN = 16.25, CHANT = [[6.75, 13.25], [5.75, SAN]], CHANP = [[11.25, 13.25], [12.25, SAN]], CHAN = [CHANT, CHANP], DAIC = 4.6, DO = 180 / Math.PI, LC = Math.hypot(1, 3);
export const VIEN = "M14.25 2.75H3.75C2.64543 2.75 1.75 3.64543 1.75 4.75V11.25C1.75 12.3546 2.64543 13.25 3.75 13.25H14.25C15.3546 13.25 16.25 12.3546 16.25 11.25V4.75C16.25 3.64543 15.3546 2.75 14.25 2.75Z";
export const TO = "M14.25 2H3.75c-1.517 0-2.75 1.233-2.75 2.75v6.5c0 1.517 1.233 2.75 2.75 2.75H14.25c1.517 0 2.75-1.233 2.75-2.75V4.75c0-1.517-1.233-2.75-2.75-2.75Z";
const quay = ([x, y], [ox, oy], r) => { const a = r / DO, c = Math.cos(a), s = Math.sin(a); return [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c]; };
/** Chuyển động của bảng, viết bằng track chữ. Chân luôn nối đúng mép dưới của bảng, dài ngắn bằng d nên nét không mỏng.
 * lat: cả giá đổi chân như vật cứng: dương ngả sang phải trên chân phải (chân trái nhấc), âm ngả sang trái trên chân trái.
 * goc: riêng tấm bảng đu quanh núm trên đỉnh (dương thì đáy sang trái), chân đứng yên trên sàn. ngang, xuong: dời tấm bảng; `lat` thì cả chân dời theo ngang.
 * Chân khi bảng hạ hay nâng: dài cố định, bàn chân trượt xoè ra trên sàn khi bảng bị ấn; bảng nâng quá tầm thì hai chân rời sàn và khép vào.
 * dua: [chân trái, chân phải], track dời ngang thêm của bàn chân (chân đang nhấc đung đưa trễ). kim: núm lắc quanh chân núm. */
export const giaBang = (dur, { lat = "0L 0", goc = "0L 0", ngang = "0L 0", xuong = "0L 0", dua = ["0L 0", "0L 0"], kim } = {}) => {
  const [A, G, X, Y, D1, D2] = [lat, goc, ngang, xuong, ...dua].map((s) => doc(s, dur)), D = [D1, D2], NUM = [9, 1.5];
  const xoay = (p, t) => { const r = A(t); return quay(p, CHAN[r > 0 ? 1 : 0][1], r); };
  const dat = (p, t) => { const [x, y] = xoay(quay(p, NUM, G(t)), t); return [x + X(t), y + Y(t)]; };
  const op = (a, b) => `0L ${a}, 1L ${b}, ${dur - 2}L ${b}, ${dur - 1}L ${a}`;
  const bp = { bang: khung(dur, "9 1.5", undefined, (t) => { const [x, y] = dat(NUM, t); return { r: A(t) + G(t), tx: x - 9, ty: y - 1.5 }; }), kim: { o: "9 2.75", up: "bang", ...(kim ? { r: kim } : { r: "0L 0" }) } };
  CHAN.forEach(([dau, ban], i) => {
    const huong = i ? 1 : -1, goc0 = Math.atan2(ban[1] - dau[1], ban[0] - dau[0]) * DO;
    bp[`n${i + 1}`] = { o: `${dau[0]} ${dau[1]}`, op: op(1, 0) };
    bp[`c${i + 1}`] = { ...khung(dur, `${dau[0]} ${dau[1]}`, undefined, (t) => {
      const [px, py] = dat(dau, t), h = 3 - Y(t);
      // Bàn chân khi bảng chỉ hạ hoặc nâng thẳng: dx là khoảng xoè ngang.
      const dx = h <= 3 ? Math.sqrt(LC * LC - h * h) : 1 - 1.7 * Math.tanh((3 * (h - 3)) / 1.7), fy = Math.min(SAN, dau[1] + Y(t) + Math.sqrt(LC * LC - dx * dx));
      const [fx, fz] = xoay([dau[0] + huong * dx + D[i](t), fy], t), vx = fx + (A(t) ? X(t) : 0) - px, vy = fz - py;
      return { tx: px - dau[0], ty: py - dau[1], r: Math.atan2(vy, vx) * DO - goc0, d: (1 - Math.hypot(vx, vy) / DAIC) / 1.01 };
    }), op: op(0, 1) };
  });
  return bp;
};
const noi = ([a, b], k = 1) => `M${a.join(" ")}L${+(a[0] + (b[0] - a[0]) * k).toFixed(4)} ${+(a[1] + (b[1] - a[1]) * k).toFixed(4)}`;
const chan = (c) => CHAN.map((p, i) => net(`n${i + 1}`, noi(p), c) + net(`c${i + 1}`, noi(p, DAIC / LC), c, AN)).join("");
/** Bảng ở bốn style. vien: viền (hở khi dấu nằm ở góc); nen, to, toD: nền outline-duo, mảng Fill, mảng Fill Duo; kim: có núm trên đỉnh hay không;
 * dong: [nền, mảng tô] nguyên tấm chỉ hiện lúc động, đi với hinhNguyen(): lúc đó khoảng hở quanh dấu ở góc hoàn toàn do ho khoét ra nên mép không gãy bậc;
 * ho(style): hình đen khoét cả ba mảng (khoảng hở đi theo dấu ở góc); lo: hình đen chỉ khoét ở Fill (dấu trong lòng bảng); loN: chỉ khoét nền outline-duo. dau(màu, style): dấu vẽ đè lên; vienVe: tự vẽ viền. */
export const veBang = ({ vien = VIEN, nen = VIEN, to = TO, toD = TO, kim = true, dong, ho = () => "", lo = "", loN = "", vienVe = () => net("bang", vien) }, dau = () => "") => {
  const num = (y) => (kim ? net("kim", `M9 ${y}V2.75`) : "");
  const tam = (d, nguyen, c, mo = "") => (dong ? `<g data-lop="" ${mo}>${mang("tamy", d, c)}${mang("tamd", nguyen, c, AN)}</g>` : mang("bang", d, c, mo));
  return {
    outline: chan(2) + vienVe() + num(1.5) + dau(2, "outline"),
    "outline-duo": khoet(ho("outline-duo") + loN, tam(nen, dong?.[0], 2, 'opacity=".3"'), "n") + chan(1) + vienVe() + num(1.5) + dau(1, "outline-duo"),
    fill: chan(2) + num(1.5) + khoet(ho("fill") + lo, tam(to, dong?.[1], 1), "t") + (lo ? "" : dau(2, "fill")),
    // Chân và núm luồn dưới mảng nhạt: khoét theo đúng tấm bảng để không hiện lên qua mảng trong suốt.
    "fill-duo": khoet(ho("fill-duo"), tam(toD, dong?.[1], 2, 'opacity=".4"'), "d") + khoet(den("bang", TO), chan(1) + num(1.375), "c") + dau(1, "fill-duo"),
  };
};
/** Hai bộ phận đi theo bảng để đổi giữa mảng gốc (tamy, lúc nghỉ) và mảng nguyên tấm (tamd, lúc động). */
// Tấm nguyên hiện sau và tắt trước khoảng hở 1 ms, để góc khuyết không bị lấp lúc đổi hình.
export const hinhNguyen = (dur) => ({
  tamy: { o: "9 1.5", up: "bang", op: `0L 1, 1L 1, 2L 0, ${dur - 4}L 0, ${dur - 3}L 1` }, tamd: { o: "9 1.5", up: "bang", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
});

// ---- presentation-screen-check ----
const TICH = "M6.497 8.75L8.106 10.25L11.503 5.75", DUR = 880, T = 325;
export default {
  y: "Nét tích rút đuôi nhấc lên cao rồi đóng mạnh xuống như con dấu, đuôi quất ra, cú đóng ấn tấm bảng lún xuống làm hai chân giá trượt xoè ra, rồi chân khép lại đẩy bảng đứng lên",
  spec: spec(DUR, {
    ...giaBang(DUR, { xuong: `40L 0, 215G -.14, ${T}L -.14, ${T + 95}O 1.2, ${T + 125}L 1.2, ${T + 315}G -.1, ${T + 440}G 0` }),
    tich: {
      o: "8.106 10.25", up: "bang", d: `185G .27, 200L .27, ${T}F 0`,
      r: `185G -10, 200L -10, ${T}F 4, ${T + 75}O 6, ${T + 115}L 6, ${T + 300}G -1, ${T + 430}G 0`,
      s: `185G .97, 200L .97, ${T}F 1.05, ${T + 75}O 1.16, ${T + 115}L 1.16, ${T + 300}G .985, ${T + 430}G 1`,
      tx: `185G -.2, 200L -.2, ${T}F 0`, ty: `185G -1.7, 200L -1.7, ${T}F .25, ${T + 75}O .55, ${T + 115}L .55, ${T + 300}G 0`,
    },
  }, { tron: true }),
  ve: veBang({ lo: netDen("tich", TICH) }, (c) => net("tich", TICH, c)),
};
