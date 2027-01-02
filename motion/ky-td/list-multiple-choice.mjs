import goc, { conDoi } from "../ky/list-multiple-choice.mjs";
const { spec, do: doKhe } = conDoi(980, {
  goc: "145S -7, 170L -7, 300F 22, 585L 22, 685S 0, 805S 4, 920S 0", nhay: "190L 0, 305F -1.6, 375O -3.6, 405L -3.6, 530F 0",
  o: "315L 0, 415O -6, 445L -6, 590F .2, 685S 1.6, 810S -.4, 930S 0", nghieng: "280L 0, 415O 12, 445L 12, 590F 0",
  d0: { r: "320L 0, 450O -14, 680S 8, 815S -2, 940S 0", ty: "320L 0, 450O -1.5, 670S .3, 810S 0" }, d1: { ty: "595L 0, 690O 1.5, 815S -.4, 940S 0" },
});
export default { y: "Con đội xếp: hai nét dấu nhân xoè bẹp lấy đà, rồi khép phắt dựng đứng bật khỏi đất, đầu dấu thúc vào đáy ô vuông hất ô bay khỏi khung, ô rơi lại đúng đầu con đội còn đang đứng, đè nó xẹp xuống, rồi cả hai nhún về chỗ", spec, ve: goc.ve };
export { doKhe };
