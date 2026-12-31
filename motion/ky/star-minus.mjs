import { spec, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { truTim } from "./heart-2-minus.mjs";
import { saoTheo, veSao } from "./star-lock.mjs";
const YEN = "M17.2449 13.6667L21.6667 9.356L14.9867 8.3867L12 2.3333L9.0133 8.3867L2.3333 9.356L7.1667 14.068L6.0253 20.72L10.4045 18.418";
// Chân sao thò xuống dưới dấu trừ là mẩu rời, hình gốc bỏ hẳn: dải khoét dày thêm về phía dưới, đi liền dấu trừ. mui (chỉ bản tô): cắt cụt đầu chân sao lúc dấu trừ đang lùi, không để thành mũi nhọn. Outline Duo gốc còn chừa một vệt nên lúc nghỉ không khoét.
const duoi = (s) => (/fill/.test(s) ? netDen("nghi", "M21 20H15", 7) + den("mui", "M11.6 26L15.9 19.3H26V26Z") : "") + netDen("tru", "M21.6667 20H1.6667", 7, AN);
/** Dấu trừ gõ vào chân sao, sao nhảy đúng một nấc, bản trong khung và bản tự do dùng chung. ds: mốc [lúc, đường cong, đầu trái, đầu phải] của dấu trừ. */
export const goSao = (dur, sao, ds) => { const T = truTim(ds, dur, { y: 17.6667, trai: 14.3333, phai: 21 }); return { T, bp: saoTheo(dur, { sao, bp: T.bp, dau: T.dau, nghi: [[17.2449, 13.6667], [10.4045, 18.418]], nhanh: [0.7, 0.06] }) }; };
// G nằm đúng trên một khung 60 hình mỗi giây (cả lượt chia đều 16,667 ms), để đầu nét viền không trễ hơn đầu dấu trừ lúc gõ.
const DUR = 850, G = 250, { T, bp } = goSao(DUR,
  { r: `${G}L 0, ${G + 45}L 17, ${G + 105}L 47, ${G + 160}L 66, ${G + 225}O 77, ${G + 340}G 70.5, ${G + 440}G 72`, tx: `${G}L 0, ${G + 90}O -.55, ${G + 260}G .1, ${G + 370}G 0` },
  [[0, "L", 14.3333, 21], [150, "S", 17.6, 22], [175, "L", 17.6, 22], [G, "F", 12.4, 20.2], [G + 25, "L", 12.4, 20.2], [G + 150, "O", 18.8, 22.3], [G + 250, "L", 18.8, 22.3], [G + 440, "G", 14.3333, 21]]);
export default {
  y: "Dấu trừ thu ngắn lùi ra rồi thọc ngang gõ vào chân ngôi sao, sao nảy quay đúng một nấc như bánh cóc, chậm dần rồi khựng vào khớp, dấu trừ dội lại rồi thong thả về chỗ",
  spec: spec(DUR, bp, { tron: true }),
  ve: veSao({ yen: YEN, ho: (s) => T.ho(s) + duoi(s) }, T.ve),
};
