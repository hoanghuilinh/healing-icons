import { spec, net, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// a (trên trái), b (trên phải), c (dưới phải), d (dưới trái). Mỗi cộng là một cánh cửa quay, khấc nào cũng đủ 90 độ.
export const TAM = { a: [7, 7], b: [17, 7], c: [17, 17], d: [7, 17] };
const ve = (ten, c = 1) => [...ten].map((n) => { const [x, y] = TAM[n]; return net(n, `M${x} ${y - 3}v6M${x + 3} ${y}h-6`, c); }).join("");
export const VE = { outline: ve("bd", 2) + ve("ac"), "outline-duo": ve("abcd"), fill: ve("bd", 2) + ve("ac"), "fill-duo": mo(0.4, ve("bd", 2)) + ve("ac") };
/** moc[tên]: { tx, ty, r, s }, đếm bằng khung 60 Hz. */
export const congQuay = (dur, moc) => spec(dur, Object.fromEntries(Object.entries(TAM).map(([n, [x, y]]) => [n, { o: `${x} ${y}`, deu: 90, ...Object.fromEntries(Object.entries(moc[n]).map(([k, v]) => [k, k60(v)])) }])), { tron: true });
// Cộng thứ i quay 11 khung, vừa quay vừa rướn sang cộng kề; đầu cánh tới sát (khe 0,4) thì cộng kề mới bị gạt: giật lùi, rồi quay ngược chiều. HUONG là hướng rướn.
const HUONG = { a: [1, 0], b: [0, 1], c: [-1, 0], d: [0, -1] }, T0 = { a: 5, b: 13, c: 21, d: 29 };
const cua = (n, i) => {
  const t = T0[n], d = i % 2 ? -1 : 1, [x, y] = HUONG[n], [lx, ly] = HUONG["dabc"[i]], k = (u, lui) => { const g = `${t + 8}S ${u * 1.5 || 0}, ${t + 18}S ${-u * 0.3 || 0}, ${t + 26}S 0`; return (i ? `${t}L 0, ${t + 3}O ${lui * 1.3 || 0}, ` : `3S ${-u * 0.9 || 0}, 5L ${-u * 0.9 || 0}, `) + g; };
  return { r: (i ? `${t}L 0, ` : "3S -16, 5L -16, ") + `${t + 11}S ${98 * d}, ${t + 20}S ${90 * d}`, tx: k(x, lx), ty: k(y, ly) };
};
export default {
  y: "Bốn cánh cửa quay: cộng trên trái lùi lấy đà rồi quay một khấc, rướn cánh gạt sang cộng bên cạnh, cộng ấy giật lùi rồi quay ngược chiều gạt tiếp cộng dưới, truyền đủ vòng tới cộng cuối, cộng cuối huých ngược cộng đầu một cái",
  spec: congQuay(950, Object.fromEntries([..."abcd"].map((n, i) => { const k = cua(n, i); return [n, i ? k : { ...k, r: k.r + ", 37L 90, 41O 76, 49S 92, 55S 90", ty: k.ty + ", 37L 0, 40O -1.1, 50S 0" }]; }))), ve: VE,
};
