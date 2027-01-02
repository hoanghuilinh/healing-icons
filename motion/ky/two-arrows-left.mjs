import { capTen, veCap } from "./two-arrows-down.mjs";
// Cánh thứ hai của mỗi mũi là cánh phía trong, sát mũi kia.
export const CAC = { d: { chop: [3.6667, 8.3333], canh: [[7.6667, 4.3333], [7.6667, 12.3333]], duoi: [20.3333, 8.3333] }, n: { chop: [9.6667, 16.3333], canh: [[13.6667, 20.3333], [13.6667, 12.3333]], duoi: [20.3333, 16.3333] } };
export default {
  y: "Chạy tiếp sức: mũi dưới lùi lấy đà rồi cụp cánh chạy nước rút tới, vươn cánh trong vỗ vào cánh mũi trên đang xoè cánh chờ, mũi trên cụp cánh nhận lệnh rồi mới phóng vút đi, mũi dưới hết phần mình đứng sững rồi thong thả lùi về",
  spec: capTen(900, CAC, {
    n: { mui: "110S -1.4, 125L -1.4, 295G 3, 340S 3.3, 410L 3.3, 690S -.3, 820S 0", duoi: "110S -.9, 140L -.9, 315G 2.7, 365S 3.3, 410L 3.3, 700S -.3, 830S 0", cup: "110S 0, 200S 18, 260L 18, 340S 6, 450S 0", tay: "110S 0, 200S 18, 285L 18, 345S 9, 400L 9, 500S 0" },
    d: { mui: "220S -.6, 335L -.6, 460G 2.3, 510O 2.5, 580L 2.5, 760S -.25, 860S 0", duoi: "220S -.2, 355L -.2, 490G 4.4, 540O 4.8, 590L 4.8, 780S -.3, 870S 0", cup: "235L 0, 315S 17, 340L 17, 420S 18, 540S -6, 740S 0" },
  }),
  ve: veCap(CAC),
};
