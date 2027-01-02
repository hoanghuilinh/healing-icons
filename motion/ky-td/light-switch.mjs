import { batTat } from "../ky/light-switch.mjs";
export default {
  y: "Bập công tắc: nửa dưới nhô ra, rồi bị ngón tay ấn bập vào, nửa trên bật loe rộng vươn cao, cả công tắc bị ấn tụt xuống, đứng một nhịp rồi bập ngược lại mạnh tới mức nẩy bổng khỏi tường, rơi xuống dộng đế rồi yên",
  ...batTat(940, {
    cao: 0.16,
    gat: "0L 1, 130S 1.25, 160L 1.25, 285F -1.25, 400L -1.25, 515F 1, 575O 1.5, 750S 1",
    ca: { ty: "130S -.8, 285F .8, 340O 3, 400L 2.9, 515F 0, 625O -3, 745F .7, 880S 0" },
  }),
};
