import goc, { xep } from "../ky/ascending-sorting.mjs";
export default {
  y: "Mũi tên rơi sâu xuống đáy làm các dòng co rúm lại, rồi vọt lên như thang máy, từng dòng phóng dài quá tay theo sau, cú cuối húc dòng trên cùng bay bổng lên rồi cả hai rơi về chỗ",
  spec: xep(1000, {
    ten: { mui: "200S -5, 240L -5, 490S 5, 545L 5, 760S -.6, 910G 0", duoi: "200S -4.4, 290L -4.4, 550S 5.6, 565L 5.6, 780S -.6, 930G 0", xoe: "200S 9, 240L 9, 490S -14, 545L -14, 760S 7, 910G 0" },
    d3: { mui: "200S -4.2, 290L -4.2, 420S 2.2, 470L 2.2, 680S -.4, 890G 0" },
    d2: { mui: "200S -4.2, 345L -4.2, 475S 1.4, 535L 1.4, 740S -.4, 910G 0" },
    d1: { mui: "200S -8, 350L -8, 575S 6.3, 605L 6.3, 830S -.6, 950G 0", duoi: "200S 0, 350L 0, 575S 2, 605L 2, 830S 0, 950L 0", ty: "200S .8, 366L .8, 508S -4.3, 590L -4.3, 800S .5, 940G 0" },
  }),
  ve: goc.ve,
};
