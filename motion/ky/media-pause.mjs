import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Bản nét: đầu thanh chỉ dời, đáy chỉ lún, hai cạnh chỉ dài ngắn dọc theo chính nó, nên nét và góc bo không đổi. Bản tô: một mảng kéo dài xuống dưới, mặt nạ cắt đáy bo tròn.
const dau = (x) => `M${x} 30V3.75A1.75 1.75 0 0 1 ${x + 1.75} 2h1.5A1.75 1.75 0 0 1 ${x + 5} 3.75V30Z`, ruot = (x) => `M${x + 1.75} 2.75h1.5a1 1 0 0 1 1 1v10.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V3.75a1 1 0 0 1 1-1Z`;
const day = (x) => `M-40 16H58V58H-40ZM${x - 1} 14.25H${x}a1.75 1.75 0 0 0 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75h1V17H${x - 1}Z`;
// Cạnh gồm nét chính chạm đúng hai đầu và một lõi mảnh chui vào trong, để chỗ nối không hở mà mép ngoài cũng không đậm lên.
const phang = (...a) => net(...a).replace('linecap="round"', 'linecap="butt"');
const thanh = (t, x, c = 1) => phang(t, `M${x + 0.75} 5V3.75a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1V5`, c) + phang("c" + t, `M${x + 0.75} 4.95V13.05M${x + 4.25} 4.95V13.05`, c) + phang("c" + t, `M${x + 0.75} 4.2V13.8M${x + 4.25} 4.2V13.8`, c).replace('width="1.5"', 'width="1.3"') + phang("d" + t, `M${x + 0.75} 13v1.25a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1V13`, c);
const nen = (t, x) => mang("n" + t, ruot(x), 2, 'opacity=".3"');
const khoi = (t, x, c, them) => khoet(den("d" + t, day(x)), mang(t, dau(x), c, them), t);
const NHAN = (d) => ({ o: "9 16", ty: `${d + 110}S -.9, ${d + 250}F 4.6, ${d + 275}L 4.6, ${d + 410}O -1.3, ${d + 600}G 0` });
const LUN = (d) => ({ o: "9 16", ty: `${d + 110}L 0, ${d + 250}F .9, ${d + 275}L .9, ${d + 410}O -.15, ${d + 600}G 0` });
// Đoạn nằm giữa đầu và đáy (cao h, đáy ở y): co giãn đúng theo khoảng cách hai đầu, nên ba đường phải chung mốc và chung đường cong.
const GIUA = (d, y, h) => ({ o: `9 ${y}`, sy: [[110, "S", -0.9, 0], [250, "F", 4.6, 0.9], [275, "L", 4.6, 0.9], [410, "O", -1.3, -0.15], [600, "G", 0, 0]].map(([t, e, tr, du]) => `${d + t}${e} ${+(1 - (tr - du) / h).toFixed(4)}`).join(), ty: LUN(d).ty });
export default {
  y: "Hai thanh lần lượt bị nhấn xuống như hai phím bấm, thanh trái trước thanh phải sau, đáy lún theo rồi bật lên quá một chút",
  spec: spec(820, { a: NHAN(0), da: LUN(0), b: NHAN(140), db: LUN(140), ca: GIUA(0, 13, 8), cb: GIUA(140, 13, 8), na: GIUA(0, 15.25, 12.5), nb: GIUA(140, 15.25, 12.5) }, { tron: true }),
  ve: {
    outline: thanh("a", 2) + thanh("b", 11, 2),
    "outline-duo": nen("a", 2) + nen("b", 11) + thanh("a", 2) + thanh("b", 11),
    fill: khoi("a", 2) + khoi("b", 11, 2),
    "fill-duo": khoi("a", 2, 2, 'opacity=".4"') + khoi("b", 11),
  },
};
