import { spec } from "./_dung.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
// Vòng lăn tại chỗ như bánh xe (khung chỉ cho dời hơn 1 đơn vị), tên trong lòng bánh bị cuốn theo một phần rồi tuột về.
export const H = hinhVong(45);
const DUR = 960;
export default {
  y: "Mũi tên lùi lên rồi rơi tuột qua khe, húc lệch vào lòng vòng làm vòng lăn đi như bánh xe, khe hở chạy lên trên, tên bị cuốn nghiêng theo, rồi bánh lăn trở về, tên chui lại vào khe",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "170S -2.6, 200L -2.6, 320F 3.3, 420O 2.4, 560L 2.2, 775G -.5, 880G 0", duoi: "170S -2.6, 210L -2.6, 325F 3.8, 390O 5, 620L 4.6, 795G -.5, 880G 0",
    g1: "120S 25, 180L 25, 250S 18, 700L 18, 800G 0", g2: "150S 30, 700L 30, 820G 24.44", ranh: "230L 0, 320S 3.4, 635L 3.4, 685G 0",
    xoay: "150S -6, 180L -6, 250S 0, 325L 0, 535G 88, 560L 88, 710S 0", nga: "325L 0, 535G 21, 570L 20, 715S 0, 790S -2.5, 890S 0",
    tx: "170S -.7, 320L -.5, 515O 1.15, 560L 1.15, 750G -.4, 880G 0", ty: "300L 0, 345O .6, 450G 0",
  }), { tron: true }),
  ve: veVongTen(H, "M5.164 5.164c3.775-3.775 9.896-3.775 13.67 0 3.775 3.775 3.775 9.896 0 13.67s-9.895 3.775-13.67 0a9.67 9.67 0 0 1-2.217-10.23", "M12 1.3333c-2.5813 0-4.9507.9227-6.7987 2.4547L14 12.5853V9c0-.552.448-1 1-1s1 .448 1 1v6c0 .552-.448 1-1 1H9c-.552 0-1-.448-1-1s.448-1 1-1h3.5853L3.788 5.2027C2.256 7.0494 1.3333 9.4187 1.3333 12c0 5.8813 4.7853 10.6667 10.6667 10.6667S22.6667 17.8814 22.6667 12 17.8813 1.3333 12 1.3333", true),
};
