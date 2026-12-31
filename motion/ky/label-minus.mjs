import { spec } from "./_dung.mjs";
import { truTim } from "./heart-2-minus.mjs";
import { nhanTheo, veNhan } from "./label-3-check.mjs";
// ---- Dùng chung cho label-minus, label-plus, label-info (tag-check khai hình riêng): tấm nhãn đứng, mũi hướng lên, có lỗ xỏ dây ở `lo`. Cả tấm đu quanh lỗ ấy như treo trên dây.
//   const H = nhanTreo(0); nhanTheo(DUR, H, { quay: H.tam, nhan: { r }, ... }); veNhan(H, { yen, ho, lo: H.lo }, dấu). ----
/** x: nhãn dời ngang bao nhiêu so với label-minus (label-info: -1.3333). */
export const nhanTreo = (x) => {
  // trai đi tiếp lên tận (19, 11): lúc dấu rời xa thì đầu viền dưới đuổi theo dấu, không dừng ở góc để lộ mép nền nhạt.
  const n = (v) => +(v + x).toFixed(4), P = (...v) => v.map((a, i) => (i % 2 ? a : n(a))).join(" ");
  const phai = `M${P(8.4914, 5.0425)}L${P(11.1054, 2.6777)}C${P(11.6134, 2.2177, 12.3867, 2.2177, 12.8947, 2.6777)}L${P(18.1227, 7.4072)}C${P(18.6814, 7.9124, 19, 8.6312, 19, 9.3844)}L${P(19, 19)}`;
  const trai = `L${P(5.8773, 7.4072)}C${P(5.3186, 7.9124, 5, 8.6312, 5, 9.3844)}L${P(5, 19)}C${P(5, 20.4733, 6.1933, 21.6667, 7.6667, 21.6667)}L${P(16.3333, 21.6667)}`;
  return {
    tam: `${n(12)} 9`, phai, trai: `M${P(8.4914, 5.0425)}${trai}C${P(17.8067, 21.6667, 19, 20.4733, 19, 19)}L${P(19, 11)}`, nen: `${phai}C${P(19, 20.4733, 17.8067, 21.6667, 16.3333, 21.6667)}L${P(7.6667, 21.6667)}C${P(6.1933, 21.6667, 5, 20.4733, 5, 19)}L${P(5, 9.3844)}C${P(5, 8.6312, 5.3186, 7.9124, 5.8773, 7.4072)}Z`,
    khoi: `M${P(20, 19)}L${P(20, 9.3873)}C${P(20, 8.3528, 19.5599, 7.3613, 18.7929, 6.6679)}L${P(13.5657, 1.9387)}C${P(12.6725, 1.1313, 11.3268, 1.1313, 10.4349, 1.9387)}L${P(5.2071, 6.6679)}C${P(4.4401, 7.3612, 4, 8.3528, 4, 9.3873)}L${P(4, 19)}C${P(4, 21.0215, 5.6445, 22.6667, 7.6667, 22.6667)}L${P(16.3333, 22.6667)}C${P(18.3555, 22.6667, 20, 21.0215, 20, 19)}Z`,
    lo: `M${P(12, 10.6667)}C${P(12.9205, 10.6667, 13.6667, 9.9205, 13.6667, 9)}C${P(13.6667, 8.0795, 12.9205, 7.3333, 12, 7.3333)}C${P(11.0795, 7.3333, 10.3333, 8.0795, 10.3333, 9)}C${P(10.3333, 9.9205, 11.0795, 10.6667, 12, 10.6667)}Z`,
  };
};

// ---- label-minus: dấu trừ là thanh gài chặn sườn tấm nhãn treo ----
const H = nhanTreo(0), YEN = "M19 13V9.3844C19 8.6312 18.6813 7.9124 18.1227 7.4072L12.8947 2.6777C12.3867 2.2177 11.6134 2.2177 11.1054 2.6777L5.8774 7.4072C5.3187 7.9124 5.0001 8.6312 5.0001 9.3844V19C5.0001 20.4733 6.1934 21.6667 7.6668 21.6667H16.3335C17.0055 21.6667 17.6122 21.4099 18.081 21";
/** Thanh trừ rút ra cho nhãn đu theo rồi đẩy nhãn về, bản trong khung và bản tự do dùng chung. ds: mốc [lúc, đường cong, đầu trái, đầu phải] của dấu trừ. */
export const rutThanh = (dur, nhan, ds) => { const T = truTim(ds, dur, { y: 17, trai: 15.6667, phai: 22.3333 }); return { T, bp: nhanTheo(dur, H, { quay: H.tam, nhan, bp: T.bp, dau: T.dau, nghi: [[19, 13], [18.081, 21]] }) }; };
const DUR = 900, { T, bp } = rutThanh(DUR,
  { r: "135O 4, 175L 4, 385S -19, 425L -19, 570G 6, 710G -2, 830G 0" },
  [[0, "L", 15.6667, 22.3333], [135, "O", 13.8, 21.6], [175, "L", 13.8, 21.6], [300, "O", 19.4, 22.45], [410, "L", 19.4, 22.45], [540, "O", 14.6, 22.2], [700, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ là thanh gài chặn sườn tấm nhãn treo, thanh ấn vào một chút rồi rút phắt ra, nhãn mất chỗ tựa liền đu hẳn sang theo quanh lỗ xỏ dây, thanh thọc trở lại đẩy nhãn bật về, đu quá một chút rồi đứng yên",
  spec: spec(DUR, bp, { tron: true }),
  ve: veNhan(H, { yen: YEN, ho: T.ho, lo: H.lo }, T.ve),
};
