import goc, { H } from "../ky/circle-open-arrow-down-right.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên nhảy lùi ra ngoài rồi rơi qua khe, húc lệch làm vòng lăn thật sang phải như bánh xe, khe hở chạy quá đỉnh, tên bị cuốn nghiêng theo lòng bánh, rồi bánh lăn ngược về chỗ, tên chui lại vào khe",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "190S -4.8, 220L -4.8, 345F 3.3, 450O 2.4, 620L 2.2, 845G -.7, 900L -.7, 1000G 0", duoi: "190S -6, 230L -6, 350F 3.8, 420O 5, 725L 4.6, 868G -.7, 912L -.7, 1005G 0",
    g1: "130S 25, 200L 25, 270S 18, 358L 18, 450S 10, 650L 10, 745S 18, 805L 18, 895G 0", g2: "170S 34, 358L 34, 450S 15, 650L 15, 745S 32, 805L 32, 920G 24.44", ranh: "255L 0, 345S 3.4, 870L 3.4, 906G 0",
    xoay: "170S -6, 200L -6, 275S 0, 348L 0, 580G 52, 605L 52, 770S 0", nga: "348L 0, 580G 19, 605L 19, 770S 0",
    tx: "190S -2.4, 348L -2.4, 580G 4.5, 615L 4.5, 800S -.8, 960S 0", ty: "330L 0, 385O 1.4, 470G 0",
  }), { tron: true }),
  ve: goc.ve,
};
