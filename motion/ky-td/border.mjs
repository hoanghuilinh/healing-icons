import { dayChun } from "../ky/border.mjs";
const { lom, cham, C, ...moi } = dayChun(960, {
  lom: ["110L 0, 275S 3, 310L 3, 385F -2.8, 425L -2.8, 535S 1, 690S 0", "127L 0, 292S 3, 327L 3, 402F -2.8, 442L -2.8, 552S 1, 707S 0"],
  goc: "315L 0, 420O 2.6, 455L 2.6, 590S 0",
  cham: ["115S .5, 265S -1.6, 315L -1.6, 420O 3.6, 460L 3.6, 640S -.6, 800S .15, 890S 0", "130S .5, 282S -1.6, 332L -1.6, 437O 3.6, 477L 3.6, 660S -.6, 820S .15, 900S 0"],
  tam: "340L 1, 450O 1.5, 490L 1.5, 660S .95, 800S 1",
});
export const so = { lom, cham, C };
export default { y: "Khung là sợi dây chun căng qua bốn góc: các chấm chụm vào giữa kéo bốn cạnh lõm sâu, rồi buông, dây bật tung cả bốn góc ra ngoài, cong vồng hẳn lên và hất chấm văng xa theo, co về quá một chút rồi thẳng lại", ...moi };
