import { batTat } from "../ky/light-switch.mjs";
export default {
  y: "Bập công tắc: nửa dưới nhô ra, rồi bị ngón tay ấn bập vào, nửa trên bật loe rộng vươn cao, cả công tắc bị ấn tụt xuống, đứng một nhịp rồi bập ngược lại mạnh tới mức nẩy bổng khỏi tường, rơi xuống dộng đế rồi yên",
  ...batTat(980, {
    cao: 0.16, nac: 0.2,
    gat: "0L 1, 130S 1.5, 160L 1.5, 285F -1.3, 325O -1.6, 450L -1.3, 565F 1, 630O 1.6, 790S .9, 890S 1",
    ca: { ty: "130S -.8, 285F .8, 340O 3, 450L 2.9, 565F 0, 665O -4.7, 790F .7, 900S 0" },
  }),
};
