import { spec } from "./_td.mjs";
import goc from "../ky/circle-info.mjs";
// Chào ngả mũ: vòng vừa chúi vừa lăn về góc dưới phải (quãng đi khớp góc lăn), chấm là cái mũ nhấc khỏi đầu đúng lúc cúi sâu nhất.
export default {
  y: "Chào ngả mũ: chữ i ngửa nhẹ ra sau, rồi cả vòng chúi sâu ra ngoài góc dưới phải, chữ i gập theo, dấu chấm nhấc khỏi đầu như cái mũ, rồi ngẩng lên đội mũ lại và lắc nhẹ về chỗ",
  spec: spec(1060, {
    root: { o: "12 12", tx: "190S -1, 430S 4.2, 540L 4.4, 800S -.6, 980S 0", ty: "190S -.5, 430S 3.1, 540L 3.35, 800S -.35, 980S 0", r: "190S -6, 430S 20, 540L 21.5, 800S -3.5, 980S 0" },
    than: { o: "12 18", sy: "190S 1.05, 410S .96, 520L .96, 720S 1.05, 800S .97, 940S 1" },
    cham: { o: "12 7.6667", ty: "300L 0, 440S -1.5, 540L -1.6, 740F .55, 800O .55, 940S 0" },
  }),
  ve: goc.ve,
};
