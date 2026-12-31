import { spec } from "./_td.mjs";
import goc, { xapThu } from "../ky/envelopes.mjs";
const DUR = 980;
export default {
  y: "Phong bì trước lùi sát vào xấp lấy đà rồi rút vọt hẳn ra khỏi phong bì sau, bay nghiêng lên góc, phong bì sau bật lùi xuống lộ thêm cạnh rồi vươn theo, hai cái chập lại trên cao, xấp thư gõ cộp xuống bàn cho bằng mép, nắp thư nảy một cái",
  spec: spec(DUR, xapThu(DUR, {
    truoc: { o: "6.3333 16.3333", tx: "135S -.75, 165L -.75, 360O 3.5, 425L 3.5, 580G 0", ty: "135S .65, 165L .65, 360O -1.8, 425L -1.8, 580S -2.6, 700F 2.6, 810O -.8, 935S 0", r: "135S 2, 165L 2, 360O -13, 425L -13, 580G 1, 700G 0" },
    sau: { o: "2.3333 20.3333", tx: "180L 0, 365O -1.8, 435L -1.8, 590G 0", ty: "180L 0, 365O 1.7, 435L 1.7, 590S -2.4, 675F 2.8, 725L 2.8, 815O -.75, 925S 0", r: "180L 0, 365O -5, 435L -5, 590G 0" },
    nap: "170L 0, 345O -1.4, 425L -1.4, 590G 0, 703L 0, 780O -1.4, 900G 0",
    lo: "165L 0, 345O 6, 435L 6, 595G 0",
  }), { tron: true }),
  ve: goc.ve,
};
