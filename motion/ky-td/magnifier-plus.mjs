import { spec } from "./_td.mjs";
import goc from "../ky/magnifier-plus.mjs";
export default {
  y: "Kính lùi nhẹ về phía tay cầm rồi lao chéo ra ngoài góc trên trái, mặt kính lớn dần lên, dấu cộng trong kính xoay bung to một phần tư vòng, rồi cả kính lùi về chỗ",
  spec: spec(880, {
    root: { o: "22 22", tx: "130S .9, 335G -3.3, 430S -3.6, 645S .3, 780G 0", ty: "130S .9, 335G -3.3, 430S -3.6, 645S .3, 780G 0" },
    kinh: { o: "15.52 15.52", s: "130S .97, 350G 1.13, 430S 1.14, 645S .98, 780G 1" },
    cong: { o: "10.3333 10.3333", up: "kinh", deu: 90, r: "130S -14, 185S -14, 360S 96, 450S 92, 645S 88, 770G 90", s: "130S .9, 185S .9, 350S 1.16, 440S 1.13, 645S .97, 770G 1" },
  }),
  ve: goc.ve,
};
