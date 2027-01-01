import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const GIAY = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const DAC = "M19 2.6667H5c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H19c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const DONG = [["c1", "M6.6667 8.3333H17.3333"], ["c2", "M6.6667 12H17.3333"], ["c3", "M6.6667 15.6667H12.3333"]];
const chu = (f) => DONG.map(([n, d]) => f(n, d)).join("");
/** Ba dòng: rút về lề trái lúc giấy tụt xuống, rồi gõ ra lần lượt; go: [bắt đầu, xong] của từng dòng. */
export const goDong = (go, rut = 125) => Object.fromEntries(DONG.map(([n], i) => {
  const [a, b] = go[i], c = rut + 8 - i * 14;
  // Dòng đầu luôn còn một mẩu ở lề, nên trang không lúc nào trống trơn.
  if (!i) return [n, { o: "6.6667 12", up: "giay", d: `15L 0, ${rut - 15}G .6, ${a}L .6, ${b}G 0` }];
  return [n, { o: "6.6667 12", up: "giay", d: `15L 0, ${c}G 1, ${a}L 1, ${b}S 0`, op: `0L 1, ${c - 8}L 1, ${c - 7}L 0, ${a + 2}L 0, ${a + 3}L 1` }];
}));
export default {
  y: "Giấy tụt xuống cho sạch trang, rồi nhích lên từng nấc như máy đánh chữ, mỗi nấc gõ ra một dòng",
  spec: spec(960, {
    giay: { o: "12 12", ty: "130O 1.8, 225L 1.8, 280O .2, 385L .2, 440O -1.3, 530L -1.3, 600O -2.5, 640L -2.5, 800G .45, 920G 0" },
    ...goDong([[125, 225], [260, 385], [425, 530]]),
  }, { tron: true }),
  ve: {
    outline: net("giay", GIAY) + chu((n, d) => net(n, d, 2)),
    "outline-duo": mang("giay", GIAY, 2, 'opacity=".3"') + net("giay", GIAY) + chu((n, d) => net(n, d)),
    fill: khoet(chu((n, d) => netDen(n, d)), mang("giay", DAC)),
    "fill-duo": mang("giay", DAC, 2, 'opacity=".4"') + chu((n, d) => net(n, d)),
  },
};
