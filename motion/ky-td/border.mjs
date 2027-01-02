import { dayChun } from "../ky/border.mjs";
const { lom, cham, C, ...moi } = dayChun(960, {
  lom: ["135L 0, 285S 3, 315L 3, 390F -1.8, 425L -1.8, 535S 1, 690S 0", "152L 0, 302S 3, 332L 3, 407F -1.8, 442L -1.8, 552S 1, 707S 0"],
  goc: "315L 0, 420O 2, 455L 2, 590S 0",
  cham: ["100S .4, 260S -1.6, 315L -1.6, 420O 3.6, 460L 3.6, 640S -.6, 800S .15, 890S 0", "117S .4, 277S -1.6, 332L -1.6, 437O 3.6, 477L 3.6, 660S -.6, 820S .15, 900S 0"],
  tam: "340L 1, 450O 1.5, 490L 1.5, 660S .95, 800S 1",
});
export const so = { lom, cham, C };
export default { y: "Khung là sợi dây chun căng qua bốn góc: các chấm chụm vào giữa kéo bốn cạnh lõm sâu, rồi buông, dây bật tung cả bốn góc ra ngoài, cong vồng hẳn lên và hất chấm văng xa theo, co về quá một chút rồi thẳng lại", ...moi };
