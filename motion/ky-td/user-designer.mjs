import { spec } from "./_td.mjs";
import goc, { xoayMu } from "../ky/user-designer.mjs";
const DUR = 1000, loe = (a, to) => ({ deu: 90, s: `${a - 130}G .7, ${a}L .7, ${a + 145}O ${to}, ${a + 175}L ${to}, ${a + 330}G 1`, r: `${a - 130}G -20, ${a}L -20, ${a + 230}S 98, ${a + 360}G 90` });
export default {
  y: "Vặn ngược mũ nồi rồi xoay vụt trọn một vòng quanh đầu, vành mũ quét tới đâu thì hất đốm sáng ở đó bay ra, xoay bật và loé to, người rướn lên theo đà, máy tính nảy khỏi bàn",
  spec: spec(DUR, {
    dau: { o: "10.6667 12", r: "140O 7, 185L 7, 400S -9, 620G 4, 820G 0", tx: "140O -.6, 185L -.6, 400S .8, 620G 0", ty: "140O .5, 185L .5, 390O -1.6, 450L -1.6, 620F .3, 780G 0" },
    ...xoayMu(DUR, "140O -28, 175L -28, 590S 376, 760G 360"),
    vai: { o: "10.6667 19.6667", ty: "140O .4, 185L .4, 400O -.7, 460L -.7, 625F .5, 800G 0" },
    lap: { o: "15.6667 22.6667", ty: "320L 0, 440O 1.4, 480L 1.4, 620O -1, 740F 0, 790O .25, 890G 0", r: "480L 0, 620O 3, 740F 0" },
    cham: { o: "19 3", s: "250L 1, 370O 1.6, 430L 1.6, 670G 1", tx: "250L 0, 370O 4.2, 430L 4.2, 670G 0", ty: "250L 0, 370O -3, 430L -3, 670F 0" },
    lon: { o: "20.6667 9.3333", ...loe(330, 1.22), tx: "330L 0, 450O 2.3, 495L 2.3, 680G 0", ty: "330L 0, 450O -.7, 495L -.7, 680G 0" },
    nho: { o: "2.5 11.8333", ...loe(500, 1.3), tx: "500L 0, 620O -1.9, 665L -1.9, 850G 0", ty: "500L 0, 620O -1.4, 665L -1.4, 850G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
