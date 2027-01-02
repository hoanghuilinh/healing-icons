import { spec } from "./_dung.mjs";
import { pip, vePip } from "./pict-in-pict-bottom-left.mjs";
export const G = [-1, -1];
const DUR = 1000;
export default {
  y: "Cửa sổ nhỏ là bức tranh treo đinh ở góc: mũi tên lùi lại rồi chọc hếch vào đáy tranh, tranh bật vênh lên quanh cái đinh, rơi về đung đưa qua lại nhỏ dần rồi treo ngay ngắn, mũi tên rút về đứng ngắm",
  spec: spec(DUR, pip(DUR, G, {
    cua: { o: "5.2 5.2", r: "150L 0, 183.33L 0, 300O -28, 350L -28, 516.67S 18, 666.67S -9, 800S 3, 916.67S 0", tx: "183.33L 0, 300O -.4, 350L -.4, 516.67S -1.3, 666.67S .2, 800S 0", ty: "183.33L 0, 300O -.8, 350L -.8, 516.67S .3, 666.67S -.3, 800S 0" },
    ten: {
      x: "133.33S .6, 166.67L .6, 283.33O -3.2, 333.33L -3.2, 533.33G -.2, 700G 0", y: "133.33S .6, 166.67L .6, 283.33O -.3, 333.33L -.3, 533.33G .2, 700G 0",
      ngan: "133.33S 1.8, 166.67L 1.8, 283.33O -.2, 333.33L -.2, 533.33G .4, 700G 0", r: "166.67L 0, 283.33O 8, 333.33L 8, 533.33G -2, 700G 0", cup: "133.33S -6, 166.67L -6, 283.33O 6, 533.33G 0",
    },
    khung: { o: "3.6667 3.6667", r: "183.33L 0, 300O -3.7, 350L -3.7, 516.67S 3, 666.67S -1, 800S 0" },
  }), { tron: true }),
  ve: vePip(G, { coGian: false }),
};
