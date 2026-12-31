import { spec } from "./_td.mjs";
import { vietNet, veBut, lienBut } from "../ky/pin-pen.mjs";
const DUR = 1000;
const B = vietNet({
  x: 12.9, rong: 9.6, cao: 1.1, song: 2, goc: [4, 28], T0: 225, T1: 600, dau: [[150, "S", 2.4, -3.2, 10], [165, "L", 2.4, -3.2, 10]], dat: "G",
  thu: [620, 715], ve: [[705, "L", 9.17, -1.6, -24], [800, "S", 6, -3, -13], [900, "S", -0.3, 0.1, 2], [980, "G", 0, 0, 0]],
});
const than = { o: "11 22.6667", r: "225L 0, 320O -8, 400S -5.5, 485S -13, 560S -10.5, 620S -14, 690L -13.5, 830G 3, 920G -.8, 990G 0" };
// Nét viết dài hơn bản trong khung nên vẽ lại với đường mực riêng.
export default {
  y: "Bút nhấc lên rồi hạ xuống viết một nét lượn thật dài ra khỏi chân ghim, cây ghim ngả dần ra nhường chỗ, gật gù theo từng nhịp viết, bút lượn về thì ghim bật thẳng dậy và đứng yên",
  spec: spec(DUR, {
    than, vong: { o: "11 10.3333", up: "than", tx: "225L 0, 345O -1.3, 430S .3, 510S -1.5, 585S -.4, 650S -1.4, 700L -1.2, 850G .8, 950G 0" },
    ...lienBut(DUR, than, B), but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veBut(B.net),
};
