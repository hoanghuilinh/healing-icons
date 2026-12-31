import { spec, net, AN } from "./_dung.mjs";
import { TIM2, timTheo, veTim, netDen } from "./heart-2-lock.mjs";
// ---- Dấu trừ nằm ngang ở heart-2-minus (y 15.6667, x 15.6667 tới 22.3333), dùng được cho heart-minus: lúc nghỉ là nét gốc, lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu dài bấy nhiêu nên độ dày và đầu tròn không đổi. ----
const DAI = 20;
/** ds: mốc [lúc, đường cong, đầu trái, đầu phải]; y, phai: chỗ của nét gốc; trai: đầu trái của nét gốc. */
export const truTim = (ds, dur, { y, trai, phai }) => {
  const theo = (f) => ds.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), o = `${(trai + phai) / 2} ${y}`, YEN = `M${phai} ${y}H${trai}`, DONG = `M${phai} ${y}H${phai - DAI}`;
  return {
    bp: { tru: { o, tx: theo((a, b) => b - phai), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` }, nghi: { o, op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` } },
    dau: [["tru", DONG], ["nghi", YEN]], ho: () => netDen("nghi", YEN, 6) + netDen("tru", DONG, 6, AN), ve: (c) => net("nghi", YEN, c) + net("tru", DONG, c, AN),
  };
};
const YEN = "M20.7661 11.6667C21.5777 10.4834 21.8958 8.9603 21.488 7.4066C21.2467 6.4893 20.7213 5.6465 20.008 5.0202C17.3347 2.6758 13.4307 3.6198 11.9987 6.5694C11.7707 6.0987 11.4707 5.6667 11.1107 5.2865C9.176 3.2494 5.9547 3.1654 3.9174 5.1013C1.8801 7.0358 1.7974 10.2572 3.7321 12.2946L11.0388 19.8867C11.5628 20.4319 12.4361 20.4319 12.9601 19.8867L13.6928 19.1259";
/** Dấu trừ và quả tim cùng chạy, bản trong khung và bản tự do dùng chung. */
export const truXep = (dur, tim, ds) => { const T = truTim(ds, dur, { y: 15.6667, trai: 15.6667, phai: 22.3333 }); return { T, bp: timTheo(dur, TIM2, { tim, bp: T.bp, dau: T.dau, nghi: [[20.7661, 11.6667], [13.6928, 19.1259]] }) }; };
const DUR = 900, { T, bp } = truXep(DUR,
  { sx: "140O 1.04, 180L 1.04, 480S .88, 530L .88, 645O 1.06, 790G .99, 870G 1", sy: "140O 1.05, 180L 1.05, 480S .84, 530L .84, 645O 1.07, 790G .99, 870G 1", r: "180L 0, 480S 7, 530L 7, 650O -1.5, 800G 0" },
  [[0, "L", 15.6667, 22.3333], [150, "O", 17.6, 20.6], [185, "G", 17.6, 20.6], [340, "O", 14.4, 22.85], [530, "L", 14.4, 22.85], [660, "G", 16.2, 22.3333], [800, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ co ngắn rồi kéo dài ra rút hơi quả tim, tim xẹp dần lún thấp xuống và ngả sang bên như bóng xì, dấu trừ thu về thì một nhịp đập bơm tim căng tròn lại",
  spec: spec(DUR, bp, { tron: true }),
  ve: veTim(TIM2, { yen: YEN, ho: T.ho }, T.ve),
};
