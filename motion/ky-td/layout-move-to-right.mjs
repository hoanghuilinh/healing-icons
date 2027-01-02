import { mocTuong, HOP, gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Tàu cập bến: cả hộp là khúc sông nổi sóng, mũi tên ngóc mũi lùi ra rồi lướt vào bồng bềnh lên xuống, tới sát thì chậm hẳn, tựa vào vạch ép cầu phao, cả bến trôi dạt sang phải, chao nghiêng hai bên theo sóng rồi lặng",
  ...gon(mocTuong(1000, HOP.phai, {
    ten: {
      mui: "150S -1.2, 180L -1.2, 400S 1.5, 505O 2.9, 610L 2.9, 820S -.2, 950S 0", duoi: "150S -1.4, 180L -1.4, 400S 1.4, 505O 2.6, 610L 2.6, 820S -.2, 950S 0",
      lech: "150S -.6, 275S 1.2, 395S -1, 525S 1, 670S -1.2, 805S .5, 950S 0", nghieng: "130S -11, 245S 12, 370S -11, 500S 9, 645S -10, 795S 5, 950S 0",
    },
    vach: { tx: "398L 0, 505O 1, 610L 1, 790S -.2, 920S 0", ty: "400L 0, 525S -1.2, 670S 1.2, 805S -.5, 950S 0", r: "400L 0, 520S 6, 665S -7, 805S 3, 950S 0" },
    root: { tx: "400L 0, 530O 3.8, 630L 3.8, 830S -.5, 960S 0", ty: "150S -.8, 285S 1.3, 410S -1, 540S 1.8, 690S -1.6, 830S .6, 960S 0", r: "150S -2, 275S 4, 405S -4, 535S 7, 685S -6, 825S 2.5, 960S 0" },
  })),
};
