import { mocTuong, HOP, gon } from "./layout-move-to-bottom.mjs";
// Mũi tên là con thuyền, vạch là cầu phao nổi. Ngang dương là phía dưới.
export default {
  y: "Tàu cập bến: mũi tên ngóc mũi lùi ra, rồi lướt vào bến bồng bềnh lên xuống theo sóng, tới sát thì chậm hẳn lại, tựa vào vạch ép cầu phao dạt vào vách, sóng dồn làm tàu và cầu dềnh lệch nhau bên lên bên xuống, rồi lặng",
  ...gon(mocTuong(980, HOP.phai, {
    ten: {
      mui: "150S -1.2, 180L -1.2, 400S 1.5, 500O 2.9, 590L 2.9, 800S -.2, 930S 0", duoi: "150S -1.4, 180L -1.4, 400S 1.4, 500O 2.6, 590L 2.6, 800S -.2, 930S 0",
      lech: "150S -.5, 275S 1, 390S -.9, 515S .9, 655S -1.1, 790S .5, 930S 0", nghieng: "130S -9, 245S 10, 365S -9, 490S 7, 630S -8, 780S 4, 930S 0",
    },
    vach: { tx: "398L 0, 500O 1, 590L 1, 770S -.2, 900S 0", ty: "400L 0, 515S -1.15, 655S 1.15, 790S -.5, 930S 0", r: "400L 0, 510S 5, 650S -6, 790S 3, 930S 0" },
    root: { tx: "400L 0, 510O .95, 600L .95, 800S -.2, 930S 0", r: "150S -.8, 275S 1.2, 400S -1.2, 520S 2.2, 660S -2, 800S .9, 930S 0" },
  })),
};
