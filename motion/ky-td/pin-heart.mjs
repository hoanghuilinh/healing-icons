import { spec } from "./_td.mjs";
import goc from "../ky/pin-heart.mjs";
import { ghim, baBan } from "../ky/pin-clock.mjs";
const DUR = 940, G = ghim(DUR, { cham: 235, nghieng: -16, nhay: 5.5, dap: 330, lun: 0.9, lac: 0.3, tre: -0.8 });
export default {
  y: "Tim lùi lại bóp nhỏ rồi đập thình tới, húc cây ghim bay bổng khỏi mặt đất ngả hẳn ra, tim giật lùi nhường chỗ, ghim rơi cắm phập xuống mũi nhọn, bẹp xuống rồi lắc nhẹ và đứng yên",
  spec: spec(DUR, {
    ...G, than: { ...G.than, tx: "235L 0, 365O -1.6, 465L -1.6, 565F 0" },
    ...baBan({ dau: { o: "18.6667 18.4667", sx: "160O .86, 195L .86, 320O 1.2, 390L 1.2, 530G .92, 700G 1", sy: "160O .8, 195L .8, 320O 1.2, 390L 1.2, 530G .92, 700G 1", r: "160O 14, 195L 14, 320O -9, 390L -9, 530G 3, 700G 0", tx: "160O 3, 195L 3, 320O .1, 390L .3, 530G 1.9, 660L 1.7, 850G 0", ty: "160O 1.6, 195L 1.6, 320O .1, 390L .3, 530G 1.2, 660L 1, 850G 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
