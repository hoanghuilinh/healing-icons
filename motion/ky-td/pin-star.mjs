import { spec } from "./_td.mjs";
import goc, { gian, saoGhim } from "../ky/pin-star.mjs";
import { nhaySao } from "../ky/file-star.mjs";
const DUR = 980, T = 575;
const than = { o: "11 10.3333", r: "205L 0, 385O 36, 440S 37, 615S 0, 710S -8, 830G 2.6, 940G 0", tx: "205L 0, 385O -1.8, 460S -1.7, 640S 0", ty: "205L 0, 385O -1.6, 460S -1.5, 625F .4, 740O 0" };
export default {
  y: "Sao nhún sâu rồi bật nhảy bổng lên xoay hai cánh trên không, đá văng mũi ghim lên thật cao, cây ghim đung đưa quanh lỗ tròn như quả lắc, sao đáp xuống thì mũi ghim quật về, quá đà một chút rồi cắm đúng chỗ cũ",
  spec: spec(DUR, {
    than, vong: { o: "11 10.3333", up: "than" },
    ...saoGhim(DUR, than, (y) => { const b = gian(nhaySao(DUR, 18.6667, y, T, { cao: 5.4, ngang: 2.6, co: 1 }), "0"); return { nhay: { ...b.nhay, sy: `150O .78, 185L .78, 330O 1.06, ${T - 135}L 1, ${T}F 1.03, ${T + 65}O .82, ${T + 200}G 1.03, ${T + 310}G 1` }, sao: { ...b.sao, r: `165G -10, ${T}S 147, ${T + 100}O 145, ${T + 220}G 144` } }; }),
  }, { tron: true }),
  ve: goc.ve,
};
