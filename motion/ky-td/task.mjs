import { spec } from "./_td.mjs";
import goc, { doDoc } from "../ky/task.mjs";
const DUR = 1060;
export default {
  y: "Mây chổng ngược đuôi đổ dốc, dấu nhắc trượt chéo xuống ủi gạch dưới văng hẳn ra ngoài, gạch dội về húc dấu nhắc nảy ngược lên dốc, mây ngửa ra đỡ rồi đung đưa nhỏ dần",
  spec: spec(DUR, doDoc(DUR, {
    may: { o: "19 19", r: "180S -5, 210L -5, 420G 20, 465L 20, 690S -4, 870S 1.2, 1030G 0", tx: "180S .2, 420G -.3, 465L -.3, 690S .2, 870G 0", ty: "180S 0, 420G -.6, 465L -.6, 690S -.9, 870S 0" },
    nhac: { tx: "180S .35, 210L .35, 420G 4.6, 560L 4.6, 740O .7, 900G 0", ty: "180S -2.6, 210L -2.6, 405G 0, 560L 0, 680O -2, 820F .25, 920G 0", r: "180S -8, 210L -8, 420G 14, 560L 14, 700O -6, 880G 0" },
    gach: "340L 0, 470O 7, 490L 7, 560F 3.55, 680O 1.9, 860S 0",
  }), { tron: true }),
  ve: goc.ve,
};
