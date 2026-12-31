import { spec } from "./_td.mjs";
import goc, { kinhGhim, vongKinh, lienKinh } from "../ky/pin-search.mjs";
const DUR = 1000;
const than = { o: "11 22.6667", r: "150L 0, 315O -15, 470L -13.5, 700S 4.5, 830G -1.4, 950G 0" };
const KINHS = kinhGhim(DUR, { di: vongKinh(DUR, { T0: 150, T1: 680, len: [6.2, -10.5], vao: [-1.7, -0.6], ra: 0.5, buong: 52, da: "140O 1.7, 330G 0, 680L 0, 770G .4, 900G 0" }), r: "140O -14, 330G 0, 560L 0, 690G -8, 800G 2, 920G 0", s: "140O .86, 330G 1.14, 520L 1.14, 690G .94, 800G 1.02, 920G 1", ho: "140L 1, 290G .86, 560L .86, 690G 1" });
export default {
  y: "Kính lúp văng ra lấy đà rồi lia một vòng rộng từ chân lên tận đầu cây ghim để dò, cây ghim ngả rạp người né ra, lỗ tròn như con mắt đảo theo kính, kính lượn về chỗ thì ghim ngó theo rồi đứng thẳng lại",
  spec: spec(DUR, {
    than,
    vong: { o: "11 10.3333", up: "than", tx: "150L 0, 300G -.6, 470S 1.7, 570L 1.5, 740S -.6, 880G 0", ty: "150L 0, 270O .9, 330L .8, 490S -1.5, 570L -1.2, 750S .4, 890G 0" },
    ...lienKinh(DUR, than, KINHS), ...KINHS,
  }, { tron: true }),
  ve: goc.ve,
};
