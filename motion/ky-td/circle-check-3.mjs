import { bung } from "../ky/circle-check-3.mjs";
const nhan = (s, k) => s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(v * k).toFixed(4)}`);
// Vòng bị bắn theo hướng 250 độ (lên, hơi sang trái); dấu tích đi cùng vòng.
const DAT = "15S -1.6, 20L -1.6, 31O 4.5, 33L 4.5, 43F -1, 46O -1, 54S 0", S = Math.sin((250 * Math.PI) / 180);
export default {
  y: "Máy bắn: cành bị vít rạp xuống kéo cả vòng trũng theo, buông ra thì cành quất dậy bắn cả vòng bay vọt lên khỏi khung, cành rung trên không, vòng rơi xuống lún một cái rồi yên",
  ...bung(950, {
    sai: 0.5,
    uon: "15S 64, 20L 64, 27O -24, 34S 16, 41S -12, 46S 12, 55S 0", goc: "15S 8, 20L 8, 27O -12, 36S 4, 46S 0",
    tich: { tx: "15S -.55, 20L -.55, 31O -1.54, 33L -1.54, 43F .34, 46O .34, 54S 0", ty: nhan(DAT, S), r: "20L 0, 29O -5, 33L -5, 44S 2, 54S 0" },
    vong: { h: 250, dat: DAT, doc: "15S -.07, 20L -.07, 26O .07, 33S 0, 42S .03, 46O -.07, 55S 0", ngang: "15S .06, 20L .06, 26O -.05, 33S 0, 42S -.02, 46O .05, 55S 0" },
  }),
};
