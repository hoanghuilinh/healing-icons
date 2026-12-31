import { spec } from "./_td.mjs";
import goc, { banhGhim } from "../ky/pin-settings.mjs";
const DUR = 1040, T1 = 630, CAM = 735;
const than = {
  o: "11 22.6667", ty: `130O 1.1, 165L 1.1, 240O -1.5, 285G -1.05, 350O -2.9, 395G -2.4, 460O -4.1, 505G -3.6, 575O -5.1, ${T1}L -5.1, ${CAM}F 0`,
  r: `130O 1.6, 165L 1.6, 240O -4.5, 285G -3, 350O -8.5, 395G -6.5, 460O -12, 505G -10, 575O -15, ${T1}L -15, ${CAM}F -3, ${CAM + 100}O 5, ${CAM + 210}G -1.4, ${CAM + 295}G 0`,
  sy: `${CAM}L 1, ${CAM + 65}O .9, ${CAM + 190}G 1.025, ${CAM + 290}G 1`, sx: `${CAM}L 1, ${CAM + 65}O 1.04, ${CAM + 190}G .99, ${CAM + 290}G 1`,
};
export default {
  y: "Bánh răng vặn ngược lấy đà kéo cây ghim lún xuống, rồi phồng to quay trọn một vòng, răng ăn vào sườn ghim kích nó leo cao từng nấc rời hẳn mặt đất và ngả dần ra, bánh khớp lại thì ghim rơi cắm phập xuống, bẹp trên mũi nhọn, lắc nhẹ rồi đứng yên",
  spec: spec(DUR, {
    than, vong: { o: "11 10.3333", up: "than", ty: `130O -1.2, 165L -1.2, 225O .9, 295G -.2, 335O .9, 405G -.2, 445O .9, 515G -.2, 560O .8, ${T1}G 0, ${CAM}G -1.2, ${CAM + 75}O -.8, ${CAM + 270}G 0`, tx: `130O -.25, 165L -.25, 240G 0, ${T1}L 0, ${CAM}G -.5, ${CAM + 100}O -1, ${CAM + 220}G .3, ${CAM + 300}G 0` },
    ...banhGhim(DUR, than, { T0: 130, T1, ve: 790, s: `130O .84, 165L .84, 370G 1.16, 560G 1.16, 720G .95, 870G 1`, tx: "165L 0, 370G .5, 560G .5, 740G 0", ty: "165L 0, 370G -.3, 560G -.3, 740G 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
