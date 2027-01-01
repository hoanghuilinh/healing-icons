import { spec } from "./_td.mjs";
import goc, { HINH, CUA, DUR_TD, XEP_TD } from "../ky/arrow-persp-door-out.mjs";
import { cuaMem } from "../ky/arrow-persp-door-in.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Cửa phối cảnh giãn dài hết cỡ hít hơi, rút mũi tên lùi sâu vào trong, rồi sập bẹp như ống bễ phụt mũi tên bay khỏi khung, chớm phồng lại bóp thêm nhát nữa đẩy mũi tên ngóc đầu chao đi, rồi cửa căng đầy và mũi tên lượn về chỗ",
  spec: spec(DUR_TD, {
    ...noiD(tenManh(DUR_TD, HINH, {
      mui: "200S -3.1, 255L -3.1, 370F 3, 430O 4, 565S 2.5, 640S 4.6, 680L 4.6, 850S -.6, 980S 0", duoi: "200S -2, 240L -2, 358F 3.2, 450O 4.4, 565S 3, 650S 4.6, 685L 4.6, 860S -.6, 980S 0", cup: "200S -20, 255L -20, 362S 9, 450O -6, 560S 6, 650O -6, 820S 0",
      nghieng: "380L 0, 480S 9, 575S -3, 660S 8, 820S -3, 940S 0",
    }, 10)),
    ...cuaMem(DUR_TD, CUA, XEP_TD, { o: "20.28 12", tx: "345L 0, 420O -2, 575S -1.6, 650S -2.2, 690L -2.2, 860S .3, 980S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
