import { spec, net, mang, khoet } from "./_dung.mjs";
import { dai, doiNghi, mieng } from "./chat-bubble-smile.mjs";
import { KHOI, KHOID, NET } from "./message.mjs";
// Miệng là một cung tròn quay quanh tâm của chính nó: quay sang bên nào là nhếch mép bên đó. trai, phai: dãy mốc số độ của mỗi nửa miệng.
const MIENG = mieng("M15.536 12.2027c-1.952 1.952-5.1187 1.952-7.0707 0", 12, 8.6667, 5);
const doDai = (moc) => moc.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${dai(+v)}`; }).join(", ");
export const nhech = (dur, { trai, phai, r, s, ty, than }) => {
  const op = doiNghi(dur), nua = (d) => ({ o: "12 8.6667", up: "than", op: op.dong, d: doDai(`0L 45, ${d}, ${dur}L 45`), r, s, ty });
  return { yen: { o: "12 8.6667", up: "than", op: op.nghi }, mt: nua(trai), mp: nua(phai), than: { o: "7.6667 21.6667", ...than } };
};
const DUR = 940;
export default {
  y: "Miệng nhếch mép sang trái, chao qua nhếch mép sang phải như đang cố làm mặt nghiêm, bong bóng lắc lư theo, rồi chịu không nổi cười toét rộng hai bên và ngửa đầu ra sau",
  spec: spec(DUR, nhech(DUR, {
    r: "150S 25, 190L 25, 360S -29, 400L -29, 550O 0", s: "400L 1, 550O 1.12, 680L 1.12, 880G 1", ty: "400L 0, 550O -.3, 680L -.3, 880G 0",
    trai: "150S 46, 190L 46, 360S 26, 400L 26, 550O 76, 680L 76, 880G 45", phai: "150S 26, 190L 26, 360S 50, 400L 50, 550O 76, 680L 76, 880G 45",
    than: { r: "160S -2.5, 200L -2.5, 375S 4.5, 410L 4.5, 570O -7, 640L -7, 790G 1.6, 910G 0", tx: "160S 0, 200L 0, 375S -.7, 410L -.7, 570O 1.05, 640L 1.05, 790G 0" },
  }), { tron: true }),
  ve: {
    outline: net("than", NET) + MIENG.phu(2),
    "outline-duo": mang("than", NET, 2, 'opacity=".3"') + net("than", NET) + MIENG.phu(1),
    fill: khoet(MIENG.lo, mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + MIENG.phu(1),
  },
};
