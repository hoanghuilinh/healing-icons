import { xo, gon } from "./tile-to-bottom.mjs";
// ===== tile-to-right: đẩy tủ =====
export default {
  y: "Đẩy tủ: mũi tên húc vào lưng tấm, tấm chúi nghiêng tựa đầu vào vách như cái thang còn chân ì lại, mũi tên ghì thêm thì chân tủ trượt theo, tấm dựng phắt sát vách làm vách lùi ra, rồi tủ lắc về chỗ",
  ...gon(xo(900, "phai", {
    ngaLo: 0.75,
    tam: { o: "18.6667 16.6667", di: "215L 0, 320O -1.3, 372L -1.3, 452F 1.85, 520L 1.85, 680S -.5, 800S 0", r: "215L 0, 320O 15, 372L 15, 438S 0, 540L 0, 660S -4, 780S 0", sx: "448L 1, 495O .74, 550S .9, 640S 1.06, 730S 1" },
    phong: { vong: "450L 0, 495O .2, 530L .2, 660S -.2, 760S 0" },
    h: { r: "452L 0, 510O 1.2, 540L 1.2, 690S -.5, 800S 0" },
    ten: { mui: "130S -1.1, 160L -1.1, 215F .61, 320O 2.6, 375L 2.6, 450F 4, 480L 5, 520L 5, 690S -.7, 820S 0", duoi: "130S -.7, 165L -.7, 230F .4, 330O 1.2, 380L 1.2, 480F 2.8, 530L 2.8, 700S -.5, 820S 0", cup: "165L 0, 225F 5, 330O -6, 380L -4, 490O -10, 530L -10, 690S 3, 800S 0" },
    nac: [0.2, 0.2, 1, 1],
  })),
};
