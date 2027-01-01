import goc, { chamQuay } from "../ky/arrow-dot-rotate-clockwise.mjs";
export default {
  y: "Mũi tên vòng rụt đuôi quay ngược thật sâu rồi vung về húc trúng chấm, chấm bắn vọt ra ngoài góc, cả vòng nghiêng chúi theo, chấm rơi trở lại nện vào mũi, hất mũi tên bật ngược lên, vòng nảy về rồi yên",
  spec: chamQuay(1020, 1, {
    mui: "195S -36, 225L -36, 262L -30, 298L -16, 330L 4, 358L 31, 390O 34, 575L 34, 592L 19, 608L 5, 645L -9, 700L -16, 880G 0", bot: "195S 30, 235L 30, 350S 0, 560L 0, 690S 14, 880S 0", s: "195S .96, 350F 1.03, 575L 1.03, 800G 1", canh: "1L 0", het: 950,
    goc: "358L 137.86, 460S 120, 575S 136.5, 610O 133, 740S 140, 880G 137.86", bk: "358L 9.4398, 465O 11.4, 575F 9.5, 740S 9.4398", bop: "358L 1, 385O .86, 465S 1.08, 560L 1.05, 585O .97, 740G 1",
    root: { tx: "195S -1, 225L -1, 350F .8, 420O 1.4, 560S .8, 575L .8, 690O -1.6, 880G 0", ty: "195S -.5, 225L -.5, 350F .4, 420O .8, 560S .4, 575L .4, 690O -1, 880G 0" },
  }),
  ve: goc.ve,
};
