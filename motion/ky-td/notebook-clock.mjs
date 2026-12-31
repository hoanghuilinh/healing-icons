import { spec } from "./_td.mjs";
import goc, { boSo, haiKim } from "../ky/notebook-clock.mjs";
const DUR = 1140, T = 550;
export default {
  y: "Mặt đồng hồ phồng dần lên trong lúc kim quét trọn một vòng, đúng lúc điểm giờ thì giật nảy, hất cuốn sổ bật ngửa nhảy khỏi mặt đất, ba vòng gáy bung ra lần lượt từ trên xuống như lò xo, rồi sổ đáp xuống lún nhẹ",
  spec: spec(DUR, {
    dau: { o: "18.3333 17.3333", s: `100O .9, ${T}S 1.04, ${T + 70}O .92, ${T + 190}G 1, ${T + 330}G .98, ${T + 430}G 1`, ty: `100O .5, ${T + 8}S 0, ${T + 100}O -3.4, ${T + 150}L -3.4, ${T + 290}F .2, ${T + 380}S .4, ${T + 450}G 0`, tx: `${T}L 0, ${T + 100}O 1.6, ${T + 150}L 1.6, ${T + 430}G 0` },
    ...haiKim(`70O -15, ${T + 10}S 367, 700G 360`, `100G -45, ${T + 5}S 6, 700G 0`),
    ...boSo({ o: "4.3333 21.6667", r: `${T}L 0, ${T + 130}O -13, ${T + 170}L -13, ${T + 310}F .8, ${T + 430}G 0`, ty: `${T}L 0, ${T + 130}O -2.6, ${T + 170}L -2.6, ${T + 310}F .7, ${T + 430}G 0` },
      (i) => { const t = T + 90 + i * 75; return { r: `${t}L 0, ${t + 100}O 22, ${t + 215}G -6, ${t + 320}G 0`, tx: `${t}L 0, ${t + 100}O -2.2, ${t + 215}G .3, ${t + 320}G 0` }; }),
  }, { tron: true }),
  ve: goc.ve,
};
