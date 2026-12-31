import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Bản nét: đầu thanh chỉ dời, đáy chỉ lún, hai cạnh chỉ dài ngắn dọc theo chính nó, nên nét và góc bo không đổi. Bản tô: một mảng kéo dài xuống dưới, mặt nạ cắt đáy bo tròn.
const dau = (x) => `M${x} 40V5A2.3333 2.3333 0 0 1 ${x + 2.3333} 2.6667h2A2.3333 2.3333 0 0 1 ${x + 6.6667} 5V40Z`, ruot = (x) => `M${x + 2.3333} 3.6667h2a1.3333 1.3333 0 0 1 1.3333 1.3333v14a1.3333 1.3333 0 0 1-1.3333 1.3333h-2a1.3333 1.3333 0 0 1-1.3333-1.3333V5a1.3333 1.3333 0 0 1 1.3333-1.3333Z`;
const day = (x) => `M-53.3333 21.3333H77.3333V77.3333H-53.3333ZM${x - 1.3333} 19H${x}a2.3333 2.3333 0 0 0 2.3333 2.3333h2a2.3333 2.3333 0 0 0 2.3333-2.3333h1.3333V22.6667H${x - 1.3333}Z`;
// Cạnh gồm nét chính chạm đúng hai đầu và một lõi mảnh chui vào trong, để chỗ nối không hở mà mép ngoài cũng không đậm lên.
const phang = (...a) => net(...a).replace('linecap="round"', 'linecap="butt"');
const thanh = (t, x, c = 1) => phang(t, `M${x + 1} 6.6667V5a1.3333 1.3333 0 0 1 1.3333-1.3333h2a1.3333 1.3333 0 0 1 1.3333 1.3333V6.6667`, c) + phang("c" + t, `M${x + 1} 6.6V17.4M${x + 5.6667} 6.6V17.4`, c) + phang("c" + t, `M${x + 1} 5.6V18.4M${x + 5.6667} 5.6V18.4`, c).replace('width="2"', 'width="1.7333"') + phang("d" + t, `M${x + 1} 17.3333v1.6667a1.3333 1.3333 0 0 0 1.3333 1.3333h2a1.3333 1.3333 0 0 0 1.3333-1.3333V17.3333`, c);
const nen = (t, x) => mang("n" + t, ruot(x), 2, 'opacity=".3"');
const khoi = (t, x, c, them) => khoet(den("d" + t, day(x)), mang(t, dau(x), c, them), t);
const NHAN = (d) => ({ o: "12 21.3333", ty: `${d + 110}S -1.2, ${d + 250}F 6.1333, ${d + 275}L 6.1333, ${d + 410}O -1.7333, ${d + 600}G 0` });
const LUN = (d) => ({ o: "12 21.3333", ty: `${d + 110}L 0, ${d + 250}F 1.2, ${d + 275}L 1.2, ${d + 410}O -.2, ${d + 600}G 0` });
// Đoạn nằm giữa đầu và đáy (cao h, đáy ở y): co giãn đúng theo khoảng cách hai đầu, nên ba đường phải chung mốc và chung đường cong.
const GIUA = (d, y, h) => ({ o: `12 ${y}`, sy: [[110, "S", -1.2, 0], [250, "F", 6.1333, 1.2], [275, "L", 6.1333, 1.2], [410, "O", -1.7333, -0.2], [600, "G", 0, 0]].map(([t, e, tr, du]) => `${d + t}${e} ${+(1 - (tr - du) / h).toFixed(4)}`).join(), ty: LUN(d).ty });
export default {
  y: "Hai thanh lần lượt bị nhấn xuống như hai phím bấm, thanh trái trước thanh phải sau, đáy lún theo rồi bật lên quá một chút",
  spec: spec(820, { a: NHAN(0), da: LUN(0), b: NHAN(140), db: LUN(140), ca: GIUA(0, 17.3333, 10.6667), cb: GIUA(140, 17.3333, 10.6667), na: GIUA(0, 20.3333, 16.6667), nb: GIUA(140, 20.3333, 16.6667) }, { tron: true }),
  ve: {
    outline: thanh("a", 2.6667) + thanh("b", 14.6667, 2),
    "outline-duo": nen("a", 2.6667) + nen("b", 14.6667) + thanh("a", 2.6667) + thanh("b", 14.6667),
    fill: khoi("a", 2.6667) + khoi("b", 14.6667, 2),
    "fill-duo": khoi("a", 2.6667, 2, 'opacity=".4"') + khoi("b", 14.6667),
  },
};
