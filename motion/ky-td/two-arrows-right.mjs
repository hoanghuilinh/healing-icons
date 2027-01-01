import goc, { CAC } from "../ky/two-arrows-right.mjs";
import { capTen } from "../ky/two-arrows-down.mjs";
export default {
  y: "Xe kéo rơ moóc: mũi dài lùi lại rồi rồ ga vọt ra ngoài khung, sợi cáp vô hình căng cứng giật nó khựng lại một nhịp, cùng lúc mũi ngắn bị giật phắt chạy theo, đuôi văng qua văng lại, rồi cả hai cùng phanh và lăn về",
  spec: capTen(1000, CAC, {
    d: { mui: "110S -1.6, 125L -1.6, 270G 5, 290L 5, 365S 4, 505S 5.9, 600L 5.9, 840S -.5, 940S 0", duoi: "110S -1, 135L -1, 295G 4.8, 375S 4.1, 525S 6, 610L 6, 850S -.5, 950S 0", cup: "110S 0, 215S 12, 275L 12, 355S -3, 485S 8, 620S -4, 820S 0" },
    n: { mui: "262L 0, 415G 6.7, 505S 8, 600L 8, 880S -.5, 960S 0", duoi: "290L 0, 465G 6.7, 530S 8, 600L 8, 880S -.5, 960S 0", cup: "262L 0, 350S 18, 520L 18, 670S -3, 820S 0", nghieng: "275L 0, 375S 9, 475S -8, 570S 5, 670S -2, 800S 0" },
  }),
  ve: goc.ve,
};
