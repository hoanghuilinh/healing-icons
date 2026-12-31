import { spec } from "./_td.mjs";
import goc from "../ky/hexadecagon-star.mjs";
const X = "170O -2.6, 200L -2.6, 520S 3.5, 590L 3.5, 800G -.6, 940G 0", Y = "170O .5, 200L .5, 380S -2.4, 560S .2, 720G 0";
export default {
  y: "Vỏ răng lăn lùi sang trái lấy đà rồi nảy lên quay tít bốn răng lướt sang phải, sao ở giữa xoay ngược chiều ba cánh rồi bật to, vỏ phanh lại, trượt về chỗ và khớp răng",
  spec: spec(1040, {
    vo: { o: "12 12", deu: 45, r: "170O -24, 200L -24, 620S 188, 790G 177, 940G 180", s: "170O .92, 200L .92, 450S 1.2, 570L 1.2, 780G .97, 940G 1", tx: X, ty: Y },
    sao: { o: "12 11.8267", deu: 72, r: "170O 30, 215L 30, 620S -226, 790G -212, 940G -216", s: "170O .8, 215L .8, 470S 1.36, 570L 1.36, 780G .93, 940G 1", tx: X, ty: Y },
  }, { tron: true }),
  ve: goc.ve,
};
