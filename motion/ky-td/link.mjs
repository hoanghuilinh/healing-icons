import { spec } from "./_td.mjs";
import goc from "../ky/link.mjs";
// Khoảng giãn của mỗi mắt trên mỗi trục: dương là dây căng, âm là hai mắt dồn vào nhau. Góc vặn đi theo độ giãn nên hai móc luôn hở nhau mà không tuột.
const DUR = 880, GIAN = [[150, "S", -0.6], [255, "O", 0.93], [330, "L", 0.9], [430, "S", -0.55], [545, "S", 0.9], [650, "S", -0.35], [760, "G", 0.12], [860, "G", 0]];
const doc = (d) => GIAN.map(([t, e, v]) => `${t}${e} ${v * d}`).join(), VAN = GIAN.map(([t, e, v]) => `${t}${e} ${+(v < 0 ? v * -12 : v * -9.4).toFixed(2)}`).join();
const mat = (o, d) => ({ o, tx: doc(d), ty: doc(d), r: VAN });
// Cả xâu bay theo trục chéo; mắt trên vọt trước nên dây căng rồi mắt dưới mới bị lôi theo, lúc về thì ngược lại.
const bay = (x, y) => `150S 1, 375S ${x}, 435G ${y}, 620S .9, 750S -.25, 860G 0`;
export default {
  y: "Xâu xích dồn lại lấy đà, mắt trên vọt chéo lên kéo dây căng rồi lôi mắt dưới bay theo ra ngoài góc khung, mắt dưới dồn sát vào, cả xâu quất ngược về, nẩy nhẹ rồi nằm yên",
  spec: spec(DUR, {
    root: { o: "12 12", tx: bay(-3.9, -3.6), ty: bay(-5.8, -5.4), r: "150S 5, 360S -13, 440G -10, 620S 6, 750S -2, 860G 0" },
    a: mat("9.2 9.2", -1),
    b: mat("14.8 14.8", 1),
  }),
  ve: goc.ve,
};
