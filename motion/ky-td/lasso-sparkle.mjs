import { spec } from "./_td.mjs";
import goc, { quang } from "../ky/lasso-sparkle.mjs";
const DUR = 1060;
export default {
  y: "Vòng thòng lọng ngả hẳn sang trái lấy đà rồi lượn một vòng rộng quanh nút buộc: vươn cao, quăng mạnh sang phải, hạ dẹt xuống, vòng về, đuôi dây quất mạnh theo trễ hơn, các đốm trong vòng loé bùng lần lượt",
  spec: spec(DUR, quang(DUR, {
    r: "150O -11, 190L -11, 430S 25, 630S -10, 810S 3, 940G 0", sy: "150S .92, 310S 1.14, 490S .88, 680S 1.06, 830G 1", sx: "150S 1, 310S .88, 500S 1.06, 680S .97, 830G 1", tx: "150O 1.4, 190L 1.4, 430S -2.6, 630S 1.4, 810G 0", ty: "150O 0, 310S -1.6, 500S .6, 680G 0",
  }, { r: "70L 0, 240S -11, 490S 24, 700S -14, 870S 3, 1000G 0" }, { lon: [170, 1.25, 1.1], nho: [385, 1.25, 1.1, 0.6], cham: [470, 1.15, 1.05] }), { tron: true }),
  ve: goc.ve,
};
