import goc, { vietBai } from "../ky/blog.mjs";
export default {
  y: "Bút vung lên khỏi trang rồi chúi ngòi xuống, trang ngả theo, các dòng cũ trôi vọt lên một nấc như bảng tin, bút kéo vút ra một dòng mới thật dài rồi hất lên và về chỗ",
  spec: vietBai({
    troi: "85L 0, 330S -5.2, 560L -5.2, 760G -3.7, 880G -4",
    dau: { ty: "50L 0, 215S -1.6", d: "50L 0, 185S .95", sy: "150L 1, 215S .2", op: "0L 0, 1L 1, 215L 1, 216L 0" },
    rut: "10L 0, 240S .1, 480L .1, 640S .15, 670L .15, 830G 0",
    T0: 325, muc: [["326L", 7.6667], ["545S", 11.6], ["740G", 10.8], ["860G", 11]],
    gian: "0L .5775, 690L .5775, 830O 0",
    but: { tx: "100O 1.6, 310S -4, 330L -4, 550S .7, 660O 4.4, 690L 4.3, 830G -.2, 910G 0", ty: "100O .6, 310S -5.4, 550L -5.4, 660O -4.6, 690L -4.5, 830G .3, 910G 0", r: "100O -14, 310S 24, 330L 24, 550S 8, 660O -20, 690L -20, 830G 3, 910G 0" },
    trang: { r: "60L 0, 320S -7, 340L -7, 565S 3.5, 620L 3.5, 790G -1.2, 900G 0", tx: "60L 0, 320S -.6, 565S -.8, 790G 0", ty: "60L 0, 320S .4, 565S -.6, 790G .2, 900G 0" },
  }),
  ve: goc.ve,
};
