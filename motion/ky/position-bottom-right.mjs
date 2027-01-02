import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [13, 13, 20.3333, 20.3333], cham: ["c00", "c10", "c20", "c30", "c40", "c41", "c01", "c02", "c03", "c04", "c14"] };
export default {
  y: "Bi-a hai băng: ô ở góc dưới phải co lại rồi bắn vọt sang trái, đập bẹp vào cột chấm, bật chéo lên đập vào hàng chấm trên, rồi lao thẳng về góc dưới phải như bi rơi vào lỗ, bẹp vào góc rồi phồng lại",
  ...datO(920, H, {
    o: { tx: `115S .6, 145L .6, 275S -7.9, 305L -7.9, 395S -4.2, 425L -4.2, ${roi(425, -4.2, 545, 1.4)}, 600L 1.4, 730S -.5, 850S 0`, ty: `115S .4, 145L .4, 290S -3.4, 395S -7.9, 425L -7.9, ${roi(425, -7.9, 545, 1.4)}, 600L 1.4, 730S -.5, 850S 0`, r: "145L 0, 275S -7, 395S 7, 545S 0" },
    dang: { r: "262L 0, 288O 1.6, 305L 1.6, 365S 0, 395L 0", b: "385L 0, 410O 1.6, 425L 1.6, 490S 0", l: "540L 0, 585O -.8, 610L -.8, 720S 0", t: "540L 0, 585O 1.6, 610L 1.6, 720S -.4, 820S 0" },
  }),
};
