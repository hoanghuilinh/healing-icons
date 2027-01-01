import { doiTen, veDoi } from "./three-arrows-left.mjs";
const ngang = (x, y) => ({ chop: [x, y], canh: [[x - 3, y - 3], [x - 3, y + 3]], duoi: [3.6667, y] });
export const CAC = { g: ngang(20.3333, 12), t: ngang(10.3333, 5.6667), d: ngang(14.3333, 18.3333) };
export default {
  y: "Chạy đua: mũi chót ở trên tách làn cụp cánh phóng một mạch vượt mặt cả hai, mũi dưới cũng rướn theo, mũi dài bị qua mặt mới gập người bứt tốc lao lên cán đích trước, bung cánh, còn hai mũi ngắn hết hơi trôi dần về sau",
  spec: doiTen(900, CAC, {
    t: { mui: "110S -1.5, 130L -1.5, 330G 11.2, 385S 11.6, 830S 0", duoi: "110S -.9, 150L -.9, 365G 6.4, 420S 6.8, 840S 0", lech: "130L 0, 225S -1, 450L -1, 650S 0", cup: "110S 0, 200S 13, 480L 13, 640S -5, 800S 0" },
    d: { mui: "140S -1, 165L -1, 380G 4.5, 430S 4.6, 800S 0", duoi: "140S -.8, 180L -.8, 400G 2.6, 450S 2.8, 820S 0", lech: "160L 0, 260S 1, 470L 1, 650S 0", cup: "140S 0, 230S 13, 480L 13, 630S -4, 780S 0" },
    g: { mui: "150S -.8, 300S -1.5, 340L -1.5, 500G 2.5, 590L 2.5, 760S -.3, 870S 0", duoi: "150S -.5, 350L -.5, 540G 3.6, 600L 3.6, 790S -.2, 880S 0", cup: "200S 13, 445L 13, 540S -7, 600L -7, 760S 0" },
  }),
  ve: veDoi(CAC),
};
