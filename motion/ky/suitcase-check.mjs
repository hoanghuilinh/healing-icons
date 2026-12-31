import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua, chuan } from "./suitcase-alert.mjs";
export const DIA = "M18.6667 12C15.7252 12 13.3333 14.3925 13.3333 17.3333C13.3333 20.2741 15.7252 22.6667 18.6667 22.6667C21.6081 22.6667 24 20.2741 24 17.3333C24 14.3925 21.6081 12 18.6667 12Z";
const lo = (p, r) => den(p, `M18.6667 ${17.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
/** Vali khuyết góc cho dấu tròn bán kính 4 ở (14, 13), dùng chung cho suitcase-check và suitcase-clock. */
export const TRON = {
  mep: [9.5677, 10.9009], ho: lo("dau", 7.1733) + lo("ho1", 7.1733), hoN: lo("dau", 7.1733) + lo("ho1", 7.1733),
  nen: "M11.3333 17.3333C11.3333 13.2897 14.6237 10 18.6667 10C19.6081 10 20.5056 10.1849 21.3333 10.5094V9C21.3333 7.5267 20.14 6.3333 18.6667 6.3333H5C3.5267 6.3333 2.3333 7.5267 2.3333 9V17.3333C2.3333 18.8067 3.5267 20 5 20H11.8428C11.5181 19.1723 11.3333 18.2748 11.3333 17.3333Z",
  // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
  to: "M12.5213 21.3333a7.2933 7.2933 0 0 1-1.188-4c0-4.0453 3.2867-7.3333 7.3333-7.3333a7.2933 7.2933 0 0 1 4 1.188V",
  toD: "M12.5217 21.3333C11.7703 20.1824 11.3333 18.8081 11.3333 17.3333C11.3333 13.2881 14.6205 10 18.6667 10C20.1417 10 21.5159 10.437 22.6667 11.1883V",
};
const TICH = "M16.3333 17.3333L18 19L21 15.6667", DUR = 880, T = 335;
// Mép phải mặt dấu chạm 24: lúc động giữ lùi vào 0,12.
const DAU = { o: "18.6667 17.3333", s: `110O .95, 230G .9, 255L .9, ${T}F .97, ${T + 80}O .94, ${T + 220}G .98, ${T + 330}G 1`, tx: `2L -.16, 110G -.16, 230G -.4667, 255L -.4667, ${T}F -.16, 780L -.16, 878.6G -.1333, 879.3L 0`, ty: `110O .2, 230G -1.4667, 255L -1.4667, ${T}F .4667, ${T + 80}O 1.2667, ${T + 110}L 1.2667, ${T + 240}G -.2, ${T + 350}G 0`, r: `110O 6, 230G -18, 255L -18, ${T}F 0` };
// Vali bị ấn bẹp từ trên xuống, đáy đứng yên; quai rời ra khỏi phần co nên nét không mỏng đi, sụp theo trễ rồi bật lên.
const THAN_VALI = { o: "12 21.3333", sy: `${T}L 1, ${T + 85}O .895, ${T + 115}L .895, ${T + 245}G 1.02, ${T + 370}G 1`, sx: `${T}L 1, ${T + 85}O 1.03, ${T + 115}L 1.03, ${T + 245}G .995, ${T + 370}G 1` };
export default {
  y: "Con dấu tích nhấc lên rồi đóng mạnh xuống góc vali, nét tích vẽ dài ra, vali bị ấn bẹp xuống nền, quai sụp vào theo rồi cả hai bật lên",
  spec: spec(DUR, {
    dau: DAU, ho1: giua(DUR, [18.6667, 17.3333], { o: "18.6667 17.3333", ty: `${T}L 0, ${T + 85}O .4133, ${T + 115}L .4133, ${T + 245}G 0` }, DAU, 0.5),
    tich: { o: "18.1333 17.6", up: "dau", d: `245L 0, 325G .16, ${T + 5}L .16, ${T + 140}O 0`, s: `${T}L 1, ${T + 140}O 1.18, ${T + 300}G 1` },
    than: THAN_VALI,
    quai: { o: "12 5.3333", ty: `${T + 15}L 0, ${T + 115}O 1.9333, ${T + 135}L 1.9333, ${T + 285}G -.4667, ${T + 410}G 0` },
  }, { tron: true }),
  ve: chuan(vali(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t"))),
};