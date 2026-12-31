import { spec } from "./_dung.mjs";
import { truTim } from "./heart-2-minus.mjs";
import { nhan3, nhanTheo, veNhan } from "./label-3-check.mjs";
const H = nhan3(4.3333), YEN = "M4.3333 15L4.3333 7.6667C4.3333 6.1933 5.5267 5 7 5L16.6973 5C17.1 5 17.48 5.1813 17.7333 5.4947L23 12L17.7333 18.5053C17.48 18.8187 17.1 19 16.6973 19L11.6667 19";
/** Dấu trừ kéo nhãn tuột lùi, bản trong khung và bản tự do dùng chung. ds: mốc [lúc, đường cong, đầu trái, đầu phải] của dấu trừ. */
export const keoNhan = (dur, nhan, ds) => { const T = truTim(ds, dur, { y: 19, trai: 1, phai: 7.6667 }); return { T, bp: nhanTheo(dur, H, { quay: "13 12", nhan, bp: T.bp, dau: T.dau, nghi: [[11.6667, 19], [4.3333, 15]] }) }; };
const DUR = 860, { T, bp } = keoNhan(DUR,
  { tx: "2L -.13, 120O -.2, 175L -.2, 345O -2.75, 440L -2.75, 610G -.2, 700G -.4, 800G -.13, 857L -.13, 858L 0", r: "120O 1.2, 175L 1.2, 335O -4, 440L -4, 590G 2, 710G -.6, 810G 0" },
  [[0, "L", 1, 7.6667], [2, "L", 1.13, 7.6667], [130, "O", 1.15, 10.4], [175, "L", 1.15, 10.4], [335, "O", 1.15, 3.4], [440, "L", 1.15, 3.4], [600, "G", 1.15, 8.2], [730, "G", 1.12, 7.6667], [DUR - 3, "G", 1.12, 7.6667], [DUR - 2, "L", 1, 7.6667]]);
export default {
  y: "Dấu trừ vươn dài ra bám lấy mép dưới tấm nhãn, rồi giật phắt ngắn lại lôi cả tấm nhãn tuột lùi theo đuôi, nhãn khựng ngóc mũi, rồi được thả cho trượt thẳng tới theo mũi nhọn về chỗ",
  spec: spec(DUR, bp, { tron: true }),
  ve: veNhan(H, { yen: YEN, ho: T.ho }, T.ve),
};
