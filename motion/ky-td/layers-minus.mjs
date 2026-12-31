import { spec } from "./_td.mjs";
import goc from "../ky/layers-minus.mjs";
import { truNgang } from "../ky/map-minus.mjs";
const DUR = 940;
export default {
  y: "Dấu trừ co lại nhấc cao lên, rồi kéo vụt dài và nện cả thân xuống, hai lớp bẹp dí sát nhau và lún theo, dấu trừ vừa rút thì lớp trên bật tung lên cao một lần rồi rơi êm về chỗ",
  spec: spec(DUR, {
    ...truNgang(DUR, [[0, "L", 16.3333, 23], [165, "O", 17.8, 20.2], [205, "L", 17.8, 20.2], [345, "F", 10.6, 23.2], [405, "O", 9.8, 23.1], [450, "L", 9.8, 23.1], [610, "S", 17, 22.6], [810, "G", 16.3333, 23]], { ty: "165O -2.2, 205L -2.2, 345F 4.2, 405O 5, 450L 5, 625S -3.4, 655L -3.4, 830G 0" }),
    tren: { o: "12 12.8333", ty: "165O -1.8, 205L -1.8, 345F 3.1, 405O 4.1, 455L 4.1, 635S -3.2, 660L -3.2, 840G 0", sy: "205L 1, 345F .87, 405O .82, 455L .82, 620S 1.05, 840G 1" },
    duoi: { o: "12 23.3333", ty: "165O -.5, 205L -.5, 345F 1.4, 405O 1.9, 465L 1.9, 660S -.9, 860G 0", sy: "285L 1, 350F .86, 405O .8, 465L .8, 650S 1.03, 860G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
