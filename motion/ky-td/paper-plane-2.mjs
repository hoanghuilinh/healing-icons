import { spec, doc } from "./_td.mjs";
import goc, { MAY, mayGiay, nghieng } from "../ky/paper-plane-2.mjs";
const DUR = 1080;
const PHI = doc("r", "180S -26, 205L -26, 460S 43, 540L 43, 790S -20, 980S 0", DUR), DUOI = doc("r", "180S .4, 460S -1, 540L -1, 790S .4, 980S 0", DUR);
export default {
  y: "Máy bay giấy chao cánh sang phải lấy đà rồi nghiêng hẳn cánh trái, vọt lên lượn gắt một vòng cung cho mũi quay ngược về bên trái, đổi cánh vòng trở xuống, chao nhẹ rồi bay thẳng đúng hướng cũ",
  spec: spec(DUR, mayGiay(DUR, MAY,
    { o: "13.6 10.4", tx: "180S -2, 330S 1.8, 460S .4, 540L 0, 790S -1.2, 980S 0", ty: "180S 1.6, 460S -2.6, 540L -2.4, 790S 1, 980S 0", r: "180S 18, 205L 18, 460S -80, 540L -80, 790S 12, 980S 0" },
    (t) => { const w = nghieng(PHI(t)); return { w, c: DUOI(t), h: Math.min(1, ...w) ** 0.5 }; },
  ), { tron: true }),
  ve: goc.ve,
};
