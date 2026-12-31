import { spec } from "./_dung.mjs";
import { dai, doiNghi, mieng } from "./chat-bubble-smile.mjs";
import { veTron } from "./msg-quote.mjs";
// Cung miệng của msg-smile cùng tâm với bong bóng (12, 12), mỗi nửa 45 độ.
const N = 45;
/** Gật ngửa mà cười: miệng trượt lên xuống trên mặt. ty: miệng trượt mấy đơn vị; rong: số độ mỗi nửa miệng; than: bong bóng lăn quanh tâm. */
export const ngua = (dur, { ty, rong, than }) => {
  const op = doiNghi(dur), m = { o: "12 12", up: "than", op: op.dong, ty, d: `0L ${N}, ${rong}, ${dur}L ${N}`.split(",").map((x) => { const [a, v] = x.trim().split(" "); return `${a} ${dai(+v)}`; }).join(", ") };
  return { yen: { o: "12 12", up: "than", op: op.nghi }, mt: m, mp: m, than: { o: "12 12", ...than } };
};
const DUR = 920;
export default {
  y: "Bong bóng gục mặt xuống nín cười, rồi ngửa mặt lên trời cười phá, miệng trượt tuốt lên giữa mặt và ngoác rộng, gật xuống lấy hơi cười thêm một tiếng nhỏ rồi cúi về",
  spec: spec(DUR, ngua(DUR, {
    ty: "130S .9, 165L .9, 335O -5.4, 385L -5.4, 475S -2.7, 570O -4.5, 610L -4.5, 780G .3, 890G 0",
    rong: "130S 35, 165L 35, 335O 66, 385L 66, 475S 54, 570O 63, 610L 63, 780G 45",
    than: { r: "130S 6, 165L 6, 345O -13, 390L -13, 485S -6, 580O -11, 620L -11, 780G 2, 890G 0", tx: "130S .55, 165L .55, 345O 0, 780L 0, 781L 0", ty: "130S .3, 165L .3, 345O -1.1, 390L -1.1, 485S -.4, 580O -1, 620L -1, 780G 0" },
  }), { tron: true }),
  ve: veTron(mieng("M7.9893 16c1.0267 1.0293 2.4453 1.6667 4.0107 1.6667s2.9747-.6333 4-1.656", 12, 12, 5.6667)),
};
