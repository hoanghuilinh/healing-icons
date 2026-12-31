import { spec } from "./_td.mjs";
import goc, { reoThu } from "../ky/envelope-phone.mjs";
const DUR = 960;
export default {
  y: "Ống nghe nín lại một nhịp rồi reo một hồi mạnh dần lên, vừa lắc gấp quanh giữa cán vừa nảy văng ra khỏi góc thư, lá thư bị rung lây bần bật ngược chiều, nắp thư nảy lách cách theo từng tiếng chuông, rồi ống nghe rơi về và cả hai nằm yên",
  spec: spec(DUR, reoThu(DUR, {
    nghe: { o: "18.4 19", r: "105S 7, 180S -13, 250S 17, 325S -21, 400S 25, 475S -26, 555S 19, 630S -11, 705S 5, 790S -2, 880S 0", tx: "110S -.5, 400S 1.6, 475S 1.6, 720G -.2, 860G 0", ty: "110S -.3, 250S .1, 325S .5, 400S .7, 475S 1.7, 720G -.2, 860G 0" },
    than: { o: "12 11.3333", r: "130S 0, 210S 2.6, 280S -3.4, 355S 4.8, 430S -5.8, 505S 6.4, 585S -4.4, 660S 2.6, 735S -1.2, 850S 0", tx: "115S -.4, 210S -.9, 280S 0, 355S -1.2, 430S -.4, 505S -1.8, 585S -.4, 660S -.6, 800S 0", ty: "115S -.8, 210S -.8, 280S -.4, 355S -.8, 430S -.2, 505S -1.4, 585S -.3, 660S -.4, 800S 0" },
    nap: "145L 0, 215S -1, 280S 0, 360S -1.7, 430S -.1, 510S -1.9, 590S 0, 670S -1, 750S .1, 850S 0",
    hep: [5, 9],
  }), { tron: true }),
  ve: goc.ve,
};
