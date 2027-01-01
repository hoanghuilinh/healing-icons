import goc, { CAC } from "../ky/three-arrows-right.mjs";
import { doiTen } from "../ky/three-arrows-left.mjs";
export default {
  y: "Chạy đua: mũi chót ở trên tách hẳn làn, cụp cánh phóng một mạch vọt hẳn lên đầu, mũi dưới rướn theo ngang ngửa, mũi dài bị qua mặt mới gập người bứt tốc lao qua tất cả, cán đích ngoài khung và bung cánh, còn hai mũi ngắn hết hơi trôi dần về sau",
  spec: doiTen(1000, CAC, {
    t: { mui: "120S -2.4, 145L -2.4, 365G 13.2, 420S 13.7, 930S 0", duoi: "120S -1.6, 165L -1.6, 400G 7.8, 455S 8.2, 940S 0", lech: "145L 0, 250S -1.8, 500L -1.8, 730S 0", cup: "110S 0, 215S 13, 530L 13, 700S -7, 890S 0" },
    d: { mui: "155S -2, 180L -2, 415G 6.6, 470S 6.8, 900S 0", duoi: "155S -1.6, 195L -1.6, 440G 4, 490S 4.3, 920S 0", lech: "180L 0, 290S 1.8, 520L 1.8, 730S 0", cup: "140S 0, 240S 13, 530L 13, 690S -6, 870S 0" },
    g: { mui: "160S -1.7, 360L -1.7, 560G 6, 650L 6, 850S -.5, 965S 0", duoi: "160S -1.2, 380L -1.2, 605G 7.6, 660L 7.6, 880S -.3, 975S 0", cup: "205S 13, 490L 13, 600S -10, 660L -10, 850S 0" },
  }),
  ve: goc.ve,
};
