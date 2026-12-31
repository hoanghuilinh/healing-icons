import { spec } from "./_td.mjs";
import goc, { chuongTim } from "../ky/heart-sparkle.mjs";
const DUR = 1000;
export default {
  y: "Quả tim treo như chiếc chuông nhỏ, mũi tim vung về phía đốm lớn rồi lắc văng hẳn sang trái, đốm lớn bắn vọt ra ngoài góc, tim lắc trả thì đốm trong múi trái loé, lắc thêm lần nữa thì chấm loé, rồi treo yên",
  spec: spec(DUR, chuongTim(DUR,
    { r: "130O -7, 160L -7, 345O 24, 375L 24, 545S -11, 700S 6, 840S -2.5, 945S 0", sy: "130O .95, 160L .95, 345O 1.06, 545S 1.02, 700S 1, 1000L 1" },
    {
      lon: { s: "130O .75, 160L .75, 345O 1.35, 390L 1.35, 585G .92, 730G 1", r: "130O -30, 160L -30, 380S 98, 585G 88, 730G 90", tx: "160L 0, 345O 3, 390L 3, 585G .7, 750G 0", ty: "160L 0, 345O 2.8, 390L 2.8, 585G .7, 750G 0" },
      nho: { s: "345O .65, 400L .65, 555O 1.5, 590L 1.5, 750G .92, 880G 1", r: "345O -28, 400L -28, 585G 10, 750G 0" },
      cham: { s: "500G .65, 565L .65, 695O 1.75, 735L 1.75, 900G 1" },
    },
  ), { tron: true }),
  ve: goc.ve,
};
