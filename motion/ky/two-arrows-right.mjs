import { capTen, veCap } from "./two-arrows-down.mjs";
export const CAC = { d: { chop: [20.3333, 8.3333], canh: [[16.3333, 4.3333], [16.3333, 12.3333]], duoi: [3.6667, 8.3333] }, n: { chop: [14.3333, 16.3333], canh: [[10.3333, 20.3333], [10.3333, 12.3333]], duoi: [3.6667, 16.3333] } };
export default {
  y: "Xe kéo rơ moóc: mũi dài lùi lại rồi rồ ga vọt đi, sợi cáp vô hình căng cứng giật nó khựng lại một nhịp, cùng lúc mũi ngắn bị giật phắt chạy theo, đuôi lắc qua lắc lại, rồi cả hai cùng phanh và lăn về",
  spec: capTen(900, CAC, {
    d: { mui: "105S -.8, 120L -.8, 245G 2.3, 265L 2.3, 330S 1.1, 460S 2.5, 540L 2.5, 760S -.25, 860S 0", duoi: "105S -.6, 130L -.6, 265G 2.2, 340S 1.3, 480S 2.6, 550L 2.6, 770S -.25, 865S 0", cup: "105S 0, 200S 12, 250L 12, 320S -3, 440S 8, 560S -3, 740S 0" },
    n: { mui: "235L 0, 375G 4.2, 455S 4.6, 540L 4.6, 800S -.3, 880S 0", duoi: "262L 0, 420G 4.1, 480S 4.6, 540L 4.6, 800S -.3, 880S 0", cup: "235L 0, 315S 18, 470L 18, 600S -2, 740S 0", nghieng: "245L 0, 340S 7, 430S -6, 520S 4, 610S -2, 720S 0" },
  }),
  ve: veCap(CAC),
};
