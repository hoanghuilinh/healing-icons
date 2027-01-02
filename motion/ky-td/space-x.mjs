import { danXep, veDan } from "../ky/space-x.mjs";
export default {
  y: "Kéo đàn hát: cây đàn ngả sang trái bóp lại, rồi vung sang phải kéo xoè hết cỡ, ba chấm lần lượt nhảy vọt lên như ba nốt nhạc, rồi đàn khép về đứng yên",
  spec: danXep(1000, {
    w: "5S -.9, 14S 3.4, 15L 3.4, 25S -1.3, 35L -1.3, 47S .7, 56S 0", xoe: "15L 0, 25S 6.5, 35L 6.5, 47S -1.5, 56S 0",
    root: { r: "4L 0, 14S -12, 15L -12, 26S 13, 35L 11, 48S -3, 57S 0", ty: "14L 0, 26S -3.4, 35L -3.4, 48S .3, 56S 0" },
    nhay: ["20L 0, 25O -2.6, 31F 0, 33S .3, 36S 0", "24L 0, 29O -2.8, 35F 0, 37S .3, 40S 0", "28L 0, 33O -2.6, 39F 0, 41S .3, 44S 0"],
  }),
  ve: veDan,
};
