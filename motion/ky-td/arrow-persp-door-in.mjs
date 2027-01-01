import { spec } from "./_td.mjs";
import goc, { HINH, CUA, DUR_TD, PHONG_TD, cuaMem } from "../ky/arrow-persp-door-in.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
// Cửa nghiêng quanh giữa cạnh xa; lúc nhai thì mũi tên nhấp nhô theo hai nhịp phồng.
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Cửa hóp sâu má thổi mũi tên lùi khỏi khung, rồi chồm tới hít mạnh, mũi tên bị hút dài ra chui tọt vào trong, xô cửa giật lùi, cửa phồng căng hết cỡ, nhai hai nhịp làm mũi tên nhấp nhô trong miệng, rồi nhổ ra, mũi tên trượt về chỗ",
  spec: spec(DUR_TD, {
    ...noiD(tenManh(DUR_TD, HINH, {
      mui: "190S -1.7, 240L -1.7, 375F 4.6, 430O 6.2, 505S 4.9, 580S 6.2, 625L 6.2, 800S -.9, 960S 0", duoi: "190S -3.8, 265L -3.8, 410F 3.8, 470O 5.4, 630L 5.4, 815S -.9, 970S 0", cup: "190S 4, 240L 4, 350S 13, 620L 13, 780S -4, 940S 0",
      nghieng: "430L 0, 500S 9, 580S -7, 670S 0",
    }, 4)),
    ...cuaMem(DUR_TD, CUA, PHONG_TD, { o: "20.3333 12", tx: "190S .5, 240L .5, 335S -1, 435S 1.6, 620L 1.6, 810S -.4, 960S 0", r: "430L 0, 500S -5, 580S 4, 670S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
