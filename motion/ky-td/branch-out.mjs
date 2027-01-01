import goc, { bat } from "../ky/branch-out.mjs";
export default {
  y: "Nhánh non nép sát xuống thân, rụt ngắn lại rồi bật tung ra vươn thật dài và vểnh cao, thân chính bị giật oằn sâu xuống rồi nẩy về",
  spec: bat(960, {
    dai: "180S -2.2, 220L -2.2, 420O 7.4, 465L 7.4, 715S -.7, 910G 0",
    nhanh: { r: "180S 5, 220L 5, 410O -18, 465L -18, 700S 1.5, 900G 0", ty: "180S .3, 220L .3, 410O -2.2, 465L -2.2, 720S 0" },
    oan: "270L 0, 415O 2.5, 455L 2.5, 660S -.6, 850G 0", than: { ty: "270L 0, 415O 1.8, 455L 1.8, 680S 0", tx: "270L 0, 415O -1.2, 455L -1.2, 700S .2, 860G 0" },
  }),
  ve: goc.ve,
};
