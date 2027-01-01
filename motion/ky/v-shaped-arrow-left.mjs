import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { L, NUA } from "./v-shaped-arrow-down.mjs";
// ===== Cánh tay gập: nhánh trên (b) là bắp tay treo ở vai, nhánh dưới (a) là cẳng tay, chỗ gập là cùi chỏ =====
export const H = { d: [8.3333, 12], h: 180, L, m: NUA, n: 3 };
/** mui: mốc cả cánh tay (tx, ty, r quanh cùi chỏ); gap: mốc gập từng nhánh (ma, mb, ca, cb của nhipGoc). Cả tay do `c` mang nên các đốt chỉ gập. */
export const gapTay = (dur, hinh, mui, gap) => {
  const G = Object.fromEntries(Object.entries(nhipGoc("g", hinh, gap, dur)).map(([k, v]) => [k, { ...v, up: "c" }])), k = veGoc([{ ten: "g", hinh }]).outline;
  return { spec: spec(dur, { c: { o: hinh.d.join(" "), ...mui }, ...G }, { tron: true }), ve: { outline: k, "outline-duo": k, fill: k, "fill-duo": k } };
};
export default {
  y: "Thúc cùi chỏ: cánh tay gập kéo khuỷu lùi lại, cẳng tay duỗi ra, rồi khuỷu hất chéo lên thúc mạnh sang trái, cẳng tay gập sập sát vào bắp tay, khựng lại ở đích một nhịp, rồi tay buông lỏng đu về",
  ...gapTay(840, H, {
    tx: "160S 1.5, 200L 1.5, 325F -4.3, 365O -5, 440L -5, 640S .4, 790G 0", ty: "160S .8, 200L .8, 325S -1.3, 440L -1.3, 660S .25, 800G 0",
  }, {
    mb: "160S 7, 200L 7, 335S -13, 440L -13, 660S 3, 800G 0", ma: "160S 11, 205L 11, 345S -27, 385O -30, 440L -30, 650S 5, 800G 0",
    ca: "190L 0, 280S 9, 370S -7, 460S 0, 560S -5, 700S 0", cb: "190L 0, 290S 4, 380S 0",
  }),
};
