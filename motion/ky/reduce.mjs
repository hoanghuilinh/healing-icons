import { spec, net, mang, mo } from "./_dung.mjs";
// Bốn góc là bốn lá màn trập: 0 trên trái, 1 trên phải, 2 dưới phải, 3 dưới trái. Lá nào cũng trượt dọc cạnh lá kế tiếp (xuôi kim đồng hồ), nên bốn lá khép như chong chóng mà không đè nhau.
const HUONG = [[1, 0], [0, 1], [-1, 0], [0, -1]], VAO = [[1, 1], [-1, 1], [-1, -1], [1, -1]], O = ["6.3333 6.3333", "17.6667 6.3333", "17.6667 17.6667", "6.3333 17.6667"];
const nhan = (m, k) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(4) || 0);
/** truot: đi dọc cạnh lá bên (3,3 là khe còn 0,7); vao: vào tâm theo đường chéo (âm là văng ra), đơn vị mỗi trục; r: từng lá xoay quanh giữa nó; root: cả chùm. */
export const manTrap = ({ truot, vao, r }, root) => ({
  ...(root ? { root } : {}),
  ...Object.fromEntries(O.map((o, i) => ["l" + i, { o, ...(HUONG[i][0] ? { tx: nhan(truot, HUONG[i][0]) } : { ty: nhan(truot, HUONG[i][1]) }), ...(vao ? { tx2: nhan(vao, VAO[i][0]), ty2: nhan(vao, VAO[i][1]) } : {}), ...(r ? { r } : {}) }])),
});
const N = ["M9 3.6667v2.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667H3.6667", "M20.3333 9h-2.6667c-1.4733 0-2.6667-1.1933-2.6667-2.6667V3.6667", "M15 20.3333v-2.6667c0-1.4733 1.1933-2.6667 2.6667-2.6667h2.6667", "M3.6667 15h2.6667c1.4733 0 2.6667 1.1933 2.6667 2.6667v2.6667"];
const F = ["M9 2.6667c-.552 0-1 .448-1 1v2.6667c0 .9187-.748 1.6667-1.6667 1.6667H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h2.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V3.6667c0-.552-.448-1-1-1Z", "M20.3333 8h-2.6667c-.9187 0-1.6667-.748-1.6667-1.6667V3.6667c0-.552-.448-1-1-1s-1 .448-1 1v2.6667c0 2.0227 1.644 3.6667 3.6667 3.6667h2.6667c.552 0 1-.448 1-1s-.448-1-1-1Z", "M20.3333 14h-2.6667c-2.0227 0-3.6667 1.644-3.6667 3.6667v2.6667c0 .552.448 1 1 1s1-.448 1-1v-2.6667c0-.9187.748-1.6667 1.6667-1.6667h2.6667c.552 0 1-.448 1-1s-.448-1-1-1Z", "M6.3333 14H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h2.6667c.9187 0 1.6667.748 1.6667 1.6667v2.6667c0 .552.448 1 1 1s1-.448 1-1v-2.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z"];
const DUR = 850;
export default {
  y: "Màn trập máy ảnh: bốn góc hé nhẹ ra lấy đà rồi mỗi góc trượt dọc cạnh góc bên cạnh, cùng xoáy khép lại đánh tách, khe chữ thập chỉ còn một sợi, giữ một thoáng rồi bật hé ra và yên",
  spec: spec(DUR, manTrap({ truot: "133.333S -.5, 283.333F 3.25, 366.667L 3.25, 533.333O -.5, 700S 0", vao: "133.333S -.75, 283.333F 0, 366.667L 0, 533.333O -.45, 700S 0" }), { tron: true }),
  ve: {
    outline: N.map((d, i) => net("l" + i, d, i % 2 ? 2 : 1)).join(""), "outline-duo": N.map((d, i) => net("l" + i, d)).join(""),
    fill: F.map((d, i) => mang("l" + i, d, i % 2 ? 2 : 1)).join(""), "fill-duo": mo(0.4, mang("l1", F[1], 2), mang("l3", F[3], 2)) + mang("l0", F[0]) + mang("l2", F[2]),
  },
};
