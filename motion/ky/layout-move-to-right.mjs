import { mocTuong, HOP, gon } from "./layout-move-to-bottom.mjs";
// Mũi tên là con thuyền, vạch là cầu phao nổi. Ngang dương là phía dưới.
export default {
  y: "Tàu cập bến: mũi tên ngóc mũi lùi ra, rồi lướt một mạch vào bến, dềnh qua một con sóng, chậm dần và tựa vào vạch ép cầu phao dạt vào vách, sóng dồn làm tàu và cầu dềnh lệch nhau hai nhịp nhỏ dần rồi lặng",
  ...gon(mocTuong(960, HOP.phai, {
    ten: {
      mui: "150S -1.2, 500S 2.9, 600L 2.9, 790S -.2, 910S 0", duoi: "150S -1.4, 500S 2.6, 600L 2.6, 790S -.2, 910S 0",
      lech: "150S -.5, 290S 0.9, 410S 0, 540S 0.8, 690S -.5, 840S 0", nghieng: "140S -7, 270S 8, 400S 0, 530S 6, 680S -4, 840S 0",
    },
    vach: { tx: "384L 0, 515S .95, 600L .95, 770S -.2, 890S 0", ty: "384L 0, 540S -.9, 690S .6, 840S 0", r: "384L 0, 530S 4, 680S -3, 840S 0" },
    root: { tx: "390L 0, 510O 0.95, 600L 0.95, 790S -.2, 910S 0", r: "150S -.6, 290S 1, 420S 0, 540S 1.8, 690S -1.1, 860S 0" },
  })),
};
