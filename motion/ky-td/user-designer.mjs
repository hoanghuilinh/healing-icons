import { spec } from "./_td.mjs";
import goc, { xoayMu, nhipXoay } from "../ky/user-designer.mjs";
const DUR = 1040, loe = (a, to) => ({ deu: 90, s: `${a - 130}G .7, ${a}L .7, ${a + 145}O ${to}, ${a + 175}L ${to}, ${a + 330}G 1`, r: `${a - 130}G -20, ${a}L -20, ${a + 230}S 98, ${a + 360}G 90` });
export default {
  y: "Vặn ngược mũ nồi rồi xoay vụt trọn một vòng quanh đầu, vành mũ quét tới đâu thì hất đốm sáng ở đó bay ra, xoay bật và loé to, người rướn lên theo đà, máy tính nảy khỏi bàn",
  spec: spec(DUR, {
    dau: { o: "10.6667 12", r: "140O 7, 165L 7, 440S -9, 640G 4, 850G 0", tx: "140O -.6, 165L -.6, 440S .8, 640G 0", ty: "140O .5, 165L .5, 400O -1.6, 500L -1.6, 660F .3, 830G 0" },
    ...xoayMu(DUR, nhipXoay(-25, 14)),
    vai: { o: "10.6667 19.6667", ty: "140O .4, 165L .4, 410O -.7, 510L -.7, 665F .5, 850G 0" },
    lap: { o: "15.6667 22.6667", ty: "425L 0, 535O 1.4, 575L 1.4, 705O -1, 815F 0, 865O .25, 960G 0", r: "575L 0, 705O 3, 815F 0" },
    cham: { o: "19 3", s: "375L 1, 490O 1.6, 545L 1.6, 770G 1", tx: "375L 0, 490O 4.2, 545L 4.2, 770G 0", ty: "375L 0, 490O -3, 545L -3, 770F 0" },
    lon: { o: "20.6667 9.3333", ...loe(425, 1.22), tx: "425L 0, 545O 2.3, 590L 2.3, 770G 0", ty: "425L 0, 545O -.7, 590L -.7, 770G 0" },
    nho: { o: "2.5 11.8333", ...loe(590, 1.3), tx: "590L 0, 710O -1.9, 755L -1.9, 930G 0", ty: "590L 0, 710O -1.4, 755L -1.4, 930G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
