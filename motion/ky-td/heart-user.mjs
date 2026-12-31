import { spec } from "./_td.mjs";
import goc, { hichTim } from "../ky/heart-user.mjs";
const DUR = 980, T = 235;
export default {
  y: "Người khuỵu hẳn xuống lấy đà rồi nhảy bổng khỏi mặt đất, đầu hích vào sườn quả tim, tim bị hất tung lên ngả hẳn đi và đập mạnh một nhịp, người rơi xuống nhún chân, tim rơi về lắc quá một chút, đập nhẹ thêm một nhịp rồi yên",
  spec: spec(DUR, hichTim(DUR,
    { r: `${T}L 0, ${T + 125}O -15, ${T + 160}L -15, ${T + 305}G 6, ${T + 440}G -2, ${T + 570}G 0`, tx: `${T}L 0, ${T + 110}O -2, ${T + 160}L -2, ${T + 305}G .3, ${T + 440}G 0`, ty: `${T}L 0, ${T + 130}O -2.7, ${T + 160}L -2.7, ${T + 290}F .8, ${T + 420}G -.2, ${T + 540}G 0`,
      s: `${T}L 1, ${T + 50}O .9, ${T + 155}O 1.08, ${T + 275}G .94, ${T + 385}G 1.05, ${T + 510}G 1` },
    { ty: "160O 2.1, 205L 2.1, 355O -5.4, 405L -5.4, 520F 1.2, 660G -.2, 780G 0", tx: "205L 0, 335O 1, 405L 1, 520F 0" },
    { ty: "205L 0, 355O -4.8, 405L -4.8, 520F 0", sy: "160O .8, 205L .8, 330O 1.12, 450G 1, 520L 1, 580O .81, 720G 1.03, 840G 1", sx: "160O 1.06, 205L 1.06, 330O .96, 450G 1, 520L 1, 580O 1.06, 720G 1", tx: "205L 0, 335O 1, 405L 1, 520F 0" },
  ), { tron: true }),
  ve: goc.ve,
};
