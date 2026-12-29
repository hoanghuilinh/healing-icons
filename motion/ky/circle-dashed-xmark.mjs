import { spec, net } from "./_dung.mjs";
import { vongDut } from "./circle-dashed-check.mjs";
const MOT = "M11.5 6.5L6.5 11.5", HAI = "M6.5 6.5L11.5 11.5";
// Vòng quay ngược chiều kim đồng hồ, ngược với circle-dashed-check, và khựng hai lần: mỗi nhát chém chặn vòng ở đúng một nấc.
const tx = "290L 0, 345O -.7, 440G 0, 540L 0, 595O .75, 730G 0", ty = "290L 0, 345O .7, 440G 0, 540L 0, 595O .7, 730G 0";
export default {
  y: "Vòng nét đứt đang quay thì nhát chém thứ nhất chặn khựng ở một nấc, vòng cố quay tiếp, nhát thứ hai chém xuống khoá hẳn ở nấc sau",
  spec: spec(900, {
    vong: { o: "9 9", deu: 45, r: "130O 10, 150G 10, 290S -47, 345O -45, 385G -45, 540S -94, 590L -94, 720G -89.3, 820G -90", tx, ty },
    nen: { o: "9 9", tx, ty },
    mot: { o: "9 9", d: "130O .2, 200L .2, 290F 0", tx: "130O .3, 200L .3, 290F -.5, 440G 0", ty: "130O -.3, 200L -.3, 290F .5, 440G 0" },
    hai: { o: "9 9", d: "310L 0, 425G .2, 450L .2, 540F 0", tx: "310L 0, 425G -.3, 450L -.3, 540F .5, 700G 0", ty: "310L 0, 425G -.3, 450L -.3, 540F .5, 700G 0" },
  }, { tron: true }),
  ve: vongDut((c) => net("mot", MOT, c) + net("hai", HAI, c)),
};
