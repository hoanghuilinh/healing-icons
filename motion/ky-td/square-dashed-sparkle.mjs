import { spec } from "./_td.mjs";
import goc, { baGoc } from "../ky/square-dashed-sparkle.mjs";
export default {
  y: "Các góc khung khép vào cùng đốm lớn vặn ngược, đốm lớn bùng xoay một phần tư vòng bắn các góc văng xa, đốm nhỏ vọt ra ngoài loé sau, rồi khung ôm lại",
  spec: spec(960, {
    lon: { o: "12 12", deu: 90, r: "165O -40, 190L -40, 445S 97, 650G 88, 810G 90", s: "165O .76, 190L .76, 330F 1.1, 430O 1.4, 475L 1.4, 660G .93, 830G 1" },
    ...baGoc([[165, "O", -1.3333], [235, "L", -1.3333], [445, "S", 4.6667], [490, "L", 4.6667], [690, "G", -0.6667], [850, "G", 0]]),
    nho: { o: "18.6687 5.2853", deu: 90, r: "90L 0, 250O -30, 300L -30, 570S 97, 740G 88, 880G 90", s: "90L 1, 250O .45, 300L .45, 440F 1, 545O 1.55, 590G 1.55, 760G .92, 890G 1", tx: "230L 0, 545O 3.3333, 590G 3.3333, 770G -.2667, 900G 0", ty: "230L 0, 545O -3.3333, 590G -3.3333, 770G .2667, 900G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
