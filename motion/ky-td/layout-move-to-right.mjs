import { mocTuong, HOP, gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Tàu cập bến: mũi tên ngóc mũi lùi ra, rồi lướt một mạch vào bến, cả hộp dềnh theo một con sóng, mũi chậm dần tựa vào vạch ép cầu phao, cả bến trôi dạt sang phải, chao hai nhịp nhỏ dần rồi lặng",
  ...gon(mocTuong(980, HOP.phai, {
    ten: {
      mui: "150S -1.2, 500S 2.9, 600L 2.9, 790S -.2, 910S 0", duoi: "150S -1.4, 500S 2.6, 600L 2.6, 790S -.2, 910S 0",
      lech: "150S -.5, 290S 1, 410S 0, 540S 0.9, 690S -.5, 840S 0", nghieng: "140S -7, 270S 8, 400S 0, 530S 6, 680S -4, 840S 0",
    },
    vach: { tx: "384L 0, 515S .95, 600L .95, 770S -.2, 890S 0", ty: "384L 0, 540S -.9, 690S .6, 840S 0", r: "384L 0, 530S 4, 680S -3, 840S 0" },
    root: { tx: "390L 0, 530O 3.9, 630L 3.9, 820S -.2, 950S 0", ty: "150S -.5, 290S 1, 420S 0, 550S 1, 700S -.7, 860S 0", r: "150S -1.5, 290S 3, 420S 0, 550S 5, 700S -3, 860S 0" },
  })),
};
