import { spec, doc, tach, ghi } from "./_td.mjs";
import goc from "../ky/paper-plane.mjs";
const DUR = 1160, BUNG = Math.atan2(7.468, 10.103), c = Math.cos(BUNG), s = Math.sin(BUNG);
// Mảnh gấp trượt song song mép bụng nên luôn dính vào thân (như bản trong khung).
const keo = doc("keo", "170G -.12, 440S .3, 740S .16, 910G -.18, 1050G .05, 1150G 0", DUR), g = (t) => { const v = keo(t); return tach(1 + v * c * s, v * s * s, -v * c * c, 1 - v * s * c); };
export default {
  y: "Máy bay giấy lùi lấy đà rồi lượn trọn một vòng nhào lộn, về đúng đường bay thì chúi nhẹ và thăng bằng",
  // Tâm vòng lượn nằm phía lưng máy bay, vuông góc với hướng bay, nên mũi luôn đi trước.
  spec: spec(DUR, {
    root: { o: "10.5 10.21", tx: "170G -2, 400G 0", ty: "170G 1.4, 400G 0", r: "170G 9, 920S -366, 1100G -360" },
    duoi: { o: "7.6667 14.6133", ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, ghi((t) => g(t)[k], DUR)])) },
  }, { tron: true }),
  ve: goc.ve,
};
