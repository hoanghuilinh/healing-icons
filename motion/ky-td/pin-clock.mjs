import { spec } from "./_td.mjs";
import goc, { ghim, baBan } from "../ky/pin-clock.mjs";
const T = 560;
export default {
  y: "Đồng hồ lùi ra xa lấy đà trong lúc kim quét trọn một vòng, tới giờ thì lao sầm vào làm cây ghim ngả rạp ra, lắc qua lắc lại quanh mũi nhọn như con lật đật rồi đứng yên",
  spec: spec(1000, {
    ...ghim(1000, { cham: T, nghieng: -17, lac: 0.45, nhip: 0.88, tre: 1.6 }),
    ...baBan({
      dau: { o: "18.6667 18", s: `100O .92, 330G 1.08, ${T - 100}L 1.08, ${T}F 1, ${T + 80}O .86, 780G 1.02, 890G 1`, tx: `90O -.5, 330G 5.2, ${T - 100}L 5.2, ${T}F -.3, ${T + 110}O 1.6, 790L 1.5, 940G 0`, ty: `90O 0, 330G -.6, ${T - 100}L -.6, ${T}F -.2, ${T + 110}O .3, 830G 0` },
      phut: { o: "18.6667 18", up: "dau", r: `80O -18, ${T + 10}S 367, 720G 360` },
      gio: { o: "18.6667 18", up: "dau", r: `90G -45, ${T}S 10, 720G 0` },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
