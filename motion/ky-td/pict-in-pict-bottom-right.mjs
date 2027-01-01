import { spec } from "./_td.mjs";
import { pip, vePip } from "../ky/pict-in-pict-bottom-left.mjs";
import { G } from "../ky/pict-in-pict-bottom-right.mjs";
const DUR = 1050;
export default {
  y: "Mũi tên lấy đà nhảy phốc lên lưng cửa sổ nhỏ, cả khung tụt phắt xuống chúi góc như đĩa cân bị quẳng quả nặng, rồi dây cân giật ngược lên quá chỗ nghỉ, cửa sổ vươn dài hất mũi tên về chỗ, khay lắc nhẹ một cái rồi cân",
  spec: spec(DUR, pip(DUR, G, {
    cao: "133.33S -.4, 333.33L -.4, 400O -1.65, 566.67L -1.65, 733.33G 1.7, 916.67G -.1, 1000G 0", rong: "333.33L 0, 400O .8, 566.67L .8, 733.33G -.6, 916.67G 0",
    ten: {
      x: "133.33S -.5, 150L -.5, 333.33S 4.4, 566.67L 4.4, 733.33G -.4, 916.67G 0", y: "133.33S .5, 150L .5, 216.67O -.6, 283.33L -.6, 333.33F -.35, 400O .8, 566.67L .8, 633.33S -.3, 733.33S -.2, 916.67G 0",
      ngan: "133.33S 1.6, 150L 1.6, 250O .3, 333.33L .3, 400O 1.6, 566.67L 1.5, 733.33G -.3, 916.67G 0", r: "150L 0, 250S -10, 333.33F 0, 566.67L 0, 666.67S -3, 833.33S 0", cup: "133.33S -6, 150L -6, 250O 8, 333.33L 8, 400O -7, 566.67L -7, 733.33G 4, 916.67G 0",
    },
    root: { o: "12 12", r: "133.33S -4, 333.33L -4, 483.33O 18, 550L 18, 733.33G -10, 883.33S 3, 1000S 0", ty: "333.33L 0, 483.33O 4.5, 550L 4.5, 733.33G -2.6, 883.33S .6, 1000S 0", tx: "333.33L 0, 483.33O 1.1, 550L 1.1, 733.33G -.6, 883.33S 0" },
    tam: { o: "21.3333 21.3333", sx: "333.33L 1, 416.67O 1.05, 566.67L 1.05, 733.33G .96, 916.67G 1", sy: "333.33L 1, 416.67O .94, 566.67L .94, 733.33G 1.05, 916.67G 1" },
  }), { tron: true }),
  ve: vePip(G),
};
