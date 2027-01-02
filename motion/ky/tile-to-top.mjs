import { xo, gon } from "./tile-to-bottom.mjs";
// ===== tile-to-top: xiếc đội đĩa =====
export default {
  y: "Xiếc đội đĩa: mũi tên nhún xuống rồi đội vào giữa bụng tấm, tấm chông chênh trên đầu mũi, chúi trái rồi chúi phải, mũi tên vọt phát nữa áp phẳng tấm lên trần, trần đội cao lên, rồi tấm rơi êm về",
  ...gon(xo(920, "tren", {
    ngaLo: 0.7,
    tam: { o: "12 11.3333", di: "190L 0, 290O .5, 400L .7, 505F 3.5, 570L 3.5, 730S -.4, 850S 0", r: "190L 0, 300O -9, 410S 9, 500F 0, 600L 0, 720S -2, 840S 0", sy: "500L 1, 545O .76, 600S .9, 690S 1.08, 780S 1", sx: "500L 1, 545O 1.1, 600S 1.05, 690S .97, 780S 1" },
    phong: { vong: "505L 0, 550O .5, 580L .5, 690S 0" },
    ten: { mui: "120S -.9, 145L -.9, 190F .61, 290O 1.2, 400L 1.4, 505F 5, 570L 5, 740S -.6, 860S 0", duoi: "120S -.7, 150L -.7, 210F .2, 300O .8, 410L .8, 520F 3, 575L 3, 750S -.5, 860S 0", cup: "150L 0, 200F 4, 300O -5, 410L -3, 540O -10, 580L -10, 730S 3, 850S 0" },
    nac: [0.35, 0.5, 1, 1],
  })),
};
