import goc, { conDoi } from "../ky/list-multiple-choice.mjs";
const { spec, do: doKhe } = conDoi(980, {
  goc: "145S -7, 170L -7, 300F 22, 450L 22, 610F -7, 770S 2, 900S 0", nhay: "190L 0, 305F -1.6, 375O -3.6, 405L -3.6, 540F 0",
  o: "315L 0, 415O -6, 455L -6, 605F .9, 770S -.3, 900S 0", nghieng: "280L 0, 415O 12, 465L 12, 610S -4, 780S 0",
  d0: { r: "320L 0, 450O -14, 620S 8, 780S -2, 920S 0", ty: "320L 0, 450O -1.5, 640S .3, 800S 0" }, d1: { ty: "605L 0, 680O 1.5, 800S -.4, 920S 0" },
});
export default { y: "Con đội xếp: hai nét dấu nhân xoè bẹp lấy đà, rồi khép phắt dựng đứng bật khỏi đất, đầu dấu thúc vào đáy ô vuông hất ô bay khỏi khung, ô rơi lại đè con đội bẹp xuống một chút rồi cả hai về chỗ", spec, ve: goc.ve };
export { doKhe };
