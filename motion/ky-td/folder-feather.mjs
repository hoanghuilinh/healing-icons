import { spec } from "./_td.mjs";
import { biaViet, veBiaLong } from "../ky/folder-feather.mjs";
// Nét viết dài hơn bản trong khung nên vẽ lại với đường mực riêng.
const DUR = 1060, B = biaViet(DUR, { x: 9.6, rong: 8.6, cao: 0.9, song: 1, goc: [0, 0], T0: 230, T1: 630, dau: [[130, "O", -2, -3, 0]], dat: "G", thu: [645, 700], ve: [[715, "G", 4.6, 0, 0], [920, "S", -0.3, 0.1, 0], [1030, "G", 0, 0, 0]] }, {
  nang: -0.6, k: "230L 0, 360S -11, 540S 9, 700S -3, 840S 0", r: "130O 14, 230L 14, 430S 8, 620S -13, 740O -10, 920S 3, 1030G 0",
  hoR: "0L 0, 380L 0, 560S 5, 690L 5, 830G 0",
  than: { o: "3 21.3333", r: "215L 0, 320S -3, 630S 9, 690L 9, 870G -4, 1000G 0", tx: "215L 0, 320S -.4, 630S .5, 690L .5, 870G 0" },
});
export default {
  y: "Lông vũ bay bổng lên lượn sang trái rồi sà xuống viết một nét cong dài kéo ra tận ngoài mép, thân lông uốn theo tay, tấm bìa cứng bị tì chúc sập vai phải theo tay viết, lông lượn về thì bìa bật ngửa ra sau rồi hạ xuống nằm yên",
  spec: spec(DUR, B.bp, { tron: true }),
  ve: veBiaLong(B.muc),
};
