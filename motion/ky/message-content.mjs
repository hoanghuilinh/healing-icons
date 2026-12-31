import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { KHOI, KHOID, NET } from "./message.mjs";
// Mỗi dòng lúc động là một nét dài 13, vẽ bao nhiêu dài bấy nhiêu; khúc cong thêm ở cuối luôn nằm ở phần không vẽ, để nới khung bao.
const X = 6.6667, DAI = 13, DU = "v1.5v-3", DONG = [["c1", 8.3333, 10.6667], ["c2", 12.3333, 7]];
const dai = (moc) => moc.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${((1 - v / (DAI + 4.5)) / 1.01).toFixed(5)}`; }).join(", ");
/** dong: độ dài (đơn vị) của hai dòng theo thời gian, bắt đầu và kết thúc ở 10.6667 và 7. */
export const doiDong = (dur, { dong, than }) => {
  const op = yenDong(dur);
  return { than: { o: "7.6667 21.6667", ...than }, cy: { o: "12 10", up: "than", op: op.yen }, ...Object.fromEntries(DONG.map(([n, y, l], i) => [n, { o: `${X} ${y}`, up: "than", d: dai(`0L ${l}, ${dong[i]}, ${dur}L ${l}`), op: op.dong }])) };
};
const chu = (f) => DONG.map(([n, y, l]) => f("cy", `M${X} ${y}H${+(X + l).toFixed(4)}`, "") + f(n, `M${X} ${y}h${DAI}${DU}`, AN)).join("");
const phu = (c) => chu((p, d, a) => net(p, d, c, a)), lo = chu((p, d, a) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${a}/>`);
const DUR = 900;
export default {
  y: "Như đang sửa câu: dòng trên xoá lùi còn một mẩu trong lúc dòng dưới viết vọt dài ra, bong bóng nghiêng theo bên nặng chữ, rồi hai dòng trả độ dài cho nhau",
  spec: spec(DUR, doiDong(DUR, {
    dong: ["140O 11.6, 175L 11.6, 370S 3.4, 480L 3.4, 680G 11.1, 820G 10.6667", "165O 5.6, 215L 5.6, 410S 11.7, 495L 11.7, 710G 6.6, 850G 7"],
    than: { r: "80L 0, 215S -1.6, 280L -1.6, 450S 5, 520L 5, 730G -1.6, 870G 0", tx: "80L 0, 280L 0, 450S -.75, 520L -.75, 730G 0" },
  }), { tron: true }),
  ve: {
    outline: net("than", NET) + phu(2),
    "outline-duo": mang("than", NET, 2, 'opacity=".3"') + net("than", NET) + phu(1),
    fill: khoet(lo, mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + phu(1),
  },
};
