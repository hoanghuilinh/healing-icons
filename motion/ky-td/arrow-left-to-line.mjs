import { spec } from "./_td.mjs";
import { HINH, TEN } from "../ky/arrow-left-to-line.mjs";
import { tenManh, vachVong, veManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Mũi tên lùi hẳn ra khỏi khung, trượt vèo tới rồi phanh gấp: mũi khựng sát vạch, hai cánh bẹt ra hãm, đuôi còn trớn vừa dồn ngắn vừa chổng lên như xe chúi đầu, rồi đuôi rơi phịch xuống nẩy một cái và giãn về chỗ",
  spec: spec(DUR, {
    ...noiD(tenManh(DUR, HINH, {
      mui: "190S -1.9, 225L -1.9, 360F .4, 400O 1.2, 560L 1.2, 740S -.5, 900S 0", duoi: "190S -5.2, 245L -5.2, 385F 3.6, 455O 7.4, 540S 5.4, 600S 6, 780S -.7, 930S 0", cup: "190S 8, 260L 8, 370O -10, 560L -10, 740S 0",
      nghieng: "345L 0, 465O -13, 500L -13, 600F 4, 690O -2, 780F 0",
    })),
    ...vachVong(DUR, HINH.vach, {}),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(veManh(HINH, TEN)).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
