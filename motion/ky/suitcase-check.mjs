import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua, chuan } from "./suitcase-alert.mjs";
export const DIA = "M14 9C11.7939 9 10 10.7944 10 13C10 15.2056 11.7939 17 14 17C16.2061 17 18 15.2056 18 13C18 10.7944 16.2061 9 14 9Z";
const lo = (p, r) => den(p, `M14 ${13 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
/** Vali khuyết góc cho dấu tròn bán kính 4 ở (14, 13), dùng chung cho suitcase-check và suitcase-clock. */
export const TRON = {
  mep: [7.17578, 8.1757], ho: lo("dau", 5.38) + lo("ho1", 5.38), hoN: lo("dau", 5.38) + lo("ho1", 5.38),
  nen: "M8.5 13C8.5 9.9673 10.9678 7.5 14 7.5C14.7061 7.5 15.3792 7.63868 16 7.88208V6.75C16 5.645 15.105 4.75 14 4.75H3.75C2.645 4.75 1.75 5.645 1.75 6.75V13C1.75 14.105 2.645 15 3.75 15H8.88211C8.63861 14.3792 8.5 13.7061 8.5 13Z",
  // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
  to: "M9.391 16a5.47 5.47 0 0 1-.891-3c0-3.034 2.465-5.5 5.5-5.5a5.47 5.47 0 0 1 3 .891V",
  toD: "M9.39126 16C8.82772 15.1368 8.5 14.1061 8.5 13C8.5 9.96609 10.9654 7.5 14 7.5C15.1063 7.5 16.1369 7.82773 17 8.39123V",
};
const TICH = "M12.25 13L13.5 14.25L15.75 11.75", DUR = 880, T = 335;
// Mép phải mặt dấu chạm 18: lúc động giữ lùi vào 0,12.
const DAU = { o: "14 13", s: `110O .95, 230G .9, 255L .9, ${T}F .97, ${T + 80}O .94, ${T + 220}G .98, ${T + 330}G 1`, tx: `2L -.12, 110G -.12, 230G -.35, 255L -.35, ${T}F -.12, 780L -.12, 878.6G -.1, 879.3L 0`, ty: `110O .15, 230G -1.1, 255L -1.1, ${T}F .35, ${T + 80}O .95, ${T + 110}L .95, ${T + 240}G -.15, ${T + 350}G 0`, r: `110O 6, 230G -18, 255L -18, ${T}F 0` };
// Vali bị ấn bẹp từ trên xuống, đáy đứng yên; quai rời ra khỏi phần co nên nét không mỏng đi, sụp theo trễ rồi bật lên.
const THAN_VALI = { o: "9 16", sy: `${T}L 1, ${T + 85}O .895, ${T + 115}L .895, ${T + 245}G 1.02, ${T + 370}G 1`, sx: `${T}L 1, ${T + 85}O 1.03, ${T + 115}L 1.03, ${T + 245}G .995, ${T + 370}G 1` };
export default {
  y: "Con dấu tích nhấc lên rồi đóng mạnh xuống góc vali, nét tích vẽ dài ra, vali bị ấn bẹp xuống nền, quai sụp vào theo rồi cả hai bật lên",
  spec: spec(DUR, {
    dau: DAU, ho1: giua(DUR, [14, 13], { o: "14 13", ty: `${T}L 0, ${T + 85}O .31, ${T + 115}L .31, ${T + 245}G 0` }, DAU, 0.5),
    tich: { o: "13.6 13.2", up: "dau", d: `245L 0, 325G .16, ${T + 5}L .16, ${T + 140}O 0`, s: `${T}L 1, ${T + 140}O 1.18, ${T + 300}G 1` },
    than: THAN_VALI,
    quai: { o: "9 4", ty: `${T + 15}L 0, ${T + 115}O 1.45, ${T + 135}L 1.45, ${T + 285}G -.35, ${T + 410}G 0` },
  }, { tron: true }),
  ve: chuan(vali(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t"))),
};