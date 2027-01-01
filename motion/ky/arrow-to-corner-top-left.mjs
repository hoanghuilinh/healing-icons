import { spec } from "./_dung.mjs";
import { veRoiGoc, NEN } from "./arrow-from-corner-bottom-left.mjs";
import { hinhVao, tenVaoGoc } from "./arrow-to-corner-bottom-left.mjs";
export const HINH = hinhVao(-1, -1);
export const VE = {
  nen: NEN, ngan: 2 / 3,
  ten: [
  "M12.748 11.3333h4.9333c.552 0 1-.448 1-1s-.448-1-1-1H10.3333c-.552 0-1 .448-1 1v7.3467c0 .552.448 1 1 1s1-.448 1-1v-4.9333l8.2933 8.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-8.2933-8.2933Z",
  "M12.748 11.3333H17.6813C18.2333 11.3333 18.6813 10.8853 18.6813 10.3333 18.6813 9.7813 18.2333 9.3333 17.6813 9.3333H10.3333C9.7813 9.3333 9.3333 9.7813 9.3333 10.3333V17.68C9.3333 18.232 9.7813 18.68 10.3333 18.68 10.8853 18.68 11.3333 18.232 11.3333 17.68V12.7467L19.6267 21.04C19.8213 21.2347 20.0773 21.3333 20.3333 21.3333 20.5893 21.3333 20.8453 21.236 21.04 21.04 21.4307 20.6493 21.4307 20.016 21.04 19.6253L12.7467 11.332 12.748 11.3333Z",
  ],
};
const DUR = 1000;
// Lúc ấn: mui = di + 5,2, khe giữ khoảng 1.
export default {
  y: "Mũi tên tì đầu vào góc khung, gồng mình dồn thân đẩy cả góc lùi sát mép trên trái, rồi góc khung bật lại hích mũi tên lùi ra và cùng về chỗ",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: { mui: "90S -.8, 105L -.8, 240G 5.2, 470S 8.5, 535L 8.5, 645F 2.6, 760O -2, 940S 0", duoi: "90S -.3, 110L -.3, 260G 4.6, 470S 10.4, 540L 10.4, 660F 4, 780O -1.5, 940S 0", cup: "535L 0, 650F 8, 800S 0" },
    goc: { di: "248L 0, 470S 3.3, 525L 3.3, 645F -2, 760S .7, 880S 0", khep: "248L 0, 350S 1, 470S -.5, 525L -.5, 645F 6, 760S -2, 880S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
