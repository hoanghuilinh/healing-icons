import { tayCam, VE } from "../ky/circle-grid-dots.mjs";
export default {
  y: "Tay cầm trong tay người chơi hăng: bấm trên, dưới, trái, phải, mỗi phím cả tay cầm vung hẳn về phía đó, bấm chốt phím giữa thì cụm phím xoáy tít một phần tư vòng, bung ra rồi khớp lại",
  spec: tayCam(1100, {
    phim: { l: "4L 1, 9S 1.55, 11L 1.55, 16S 1", x: "11L 1, 18S 1.55, 20L 1.55, 25S 1", t: "19L 1, 25S 1.55, 27L 1.55, 32S 1", p: "26L 1, 33S 1.55, 35L 1.55, 40S 1", g: "33L 1, 37S .75, 43S 1.75, 45L 1.75, 55S .93, 63S 1" },
    xoe: "33L 0, 37S -.6, 43S 1.4, 45L 1.4, 55S -.2, 63S 0",
    cum: { ty: "4S .4, 9S -1.3, 11L -1.3, 18S 1.3, 20L 1.3, 25S 0", tx: "19L 0, 25S -1.3, 27L -1.3, 33S 1.3, 35L 1.3, 40S 0", r: "33L 0, 37S -10, 47S 98, 55S 88, 62S 90" },
    v: { s: "34L 1, 38S .94, 43S 1.12, 45L 1.12, 54S .98, 60S 1" },
    root: { ty: "4S .7, 9S -4.2, 11L -4.2, 18S 4.2, 20L 4.2, 25S 0", tx: "19L 0, 25S -4.2, 27L -4.2, 33S 4.2, 35L 4.2, 41S 0" },
  }),
  ve: VE,
};
