import { spec } from "./_td.mjs";
import { vietKhay, veViet } from "../ky/archive-pencil.mjs";
const DUR = 1060, B = vietKhay(1.2, { x: 6.9, rong: 6.5, cao: 1.15, song: 1.5, goc: [24, 32], T0: 225, T1: 640, dau: [[120, "O", 1.2, -2, -7]], dat: "G", thu: [655, 745], ve: [[750, "O", 0.6, -1.9, -9], [920, "S", -0.2, 0.2, 2], [1030, "G", 0, 0, 0]] });
// Nét viết dài hơn bản trong khung nên vẽ lại với đường mực riêng.
export default {
  y: "Bút nhấc bổng lên rồi sà vào lòng khay viết một nét gợn dài vung cả cán bút, khay chòng chành như thuyền: nhịp đầu chúi trái, nhịp sau chúi phải rồi nẩy lên; bút lượn cao về góc, khay ngồi lại",
  spec: spec(DUR, {
    khay: { o: "12 21.3333", tx: "215L 0, 335S -.8, 560S 0", r: "215L 0, 335S -8, 425S -3, 570S 5.5, 650S 3.5, 790G -2, 920G 0", sy: "120O 1.03, 215S 1, 335S .89, 425S 1.03, 570S .93, 670S .96, 780O 1.06, 890G .98, 980G 1", ty: "215L 0, 335S 1, 425S -.3, 570S .8, 670S .6, 790O -1.6, 900F 0" },
    mieng: { o: "12 15", up: "khay", ty: "215L 0, 360S 1, 455S -.7, 595S 1, 680L .8, 780S -.8, 900F .5, 1000G 0" },
    tren: { o: "12 12", up: "khay", d: "20L 0, 190S -.16, 470L -.16, 620S -.12, 840S 0" },
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veViet(B.net),
};
