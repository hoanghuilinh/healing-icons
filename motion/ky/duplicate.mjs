import { spec, net, mang, mo, den, khoet, AN } from "./_dung.mjs";
import { to } from "./clone.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Hai tờ nhân đôi, tờ sau nằm xiên (duplicate, duplicate-2, duplicate-plus-2). lat: tờ trước ở góc trên trái (hình xoay nửa vòng). =====
// Nét tờ sau lúc nghỉ hở hai đầu. Lúc hai tờ rời nhau, hai khúc nối "pa", "pb" mọc ra từ hai đầu ấy, chạy hết chu vi tờ sau và chui xuống dưới tờ trước, nên tờ sau luôn đọc ra một tờ đủ bốn cạnh.
const GOC = (8.4527 * Math.PI) / 180, [CO, SI] = [Math.cos(GOC), Math.sin(GOC)], s4 = (n) => +n.toFixed(4), s2 = (n) => +n.toFixed(2);
const SAU = ["M16.5349 3.6666C16.0029 2.7486 14.9535 2.1978 13.84 2.3638L4.608 3.736C3.152 3.9519 2.1467 5.308 2.3627 6.7653L3.6667 15.5397", "M7.465 20.3333C7.997 21.2513 9.0465 21.8021 10.1599 21.6361L19.392 20.264C20.848 20.0481 21.8533 18.692 21.6373 17.2347L20.3333 8.4603"];
/** Tâm của tờ sau và tờ trước. */
export const TAM = [{ sau: [10.302, 10.303], truoc: [14, 14] }, { sau: [13.698, 13.697], truoc: [10, 10] }];
const KHUC = (() => {
  // Toạ độ theo tờ sau (chưa xiên), tâm tờ là gốc; góc bo chẻ thành khúc 10 độ.
  const H = 7.3333, r = 2.6667, k = H - r, cung = (x, y, a, b) => Array.from({ length: Math.round(Math.abs(b - a) / 10) + 1 }, (_, i, m) => { const g = ((a + ((b - a) * i) / Math.round(Math.abs(b - a) / 10)) * Math.PI) / 180; return [x + r * Math.cos(g), y + r * Math.sin(g)]; });
  const ra = (P, dau) => [dau, ...P.map(([x, y]) => [10.302 + x * CO + y * SI, 10.303 - x * SI + y * CO])];
  return [ra([...cung(k, -k, -15, 0), ...cung(k, k, 0, 90)], [16.5349, 3.6666]), ra([...cung(-k, k, 180, 90), [k, H]], [3.6667, 15.5397])];
})();
const noi = (P, lat) => "M" + P.map(([x, y]) => (lat ? [24 - x, 24 - y] : [x, y]).map(s2).join(" ")).join("L");
const KIN = (lat) => { const p = (x, y) => { const a = 9.9234 + x * CO + y * SI, b = 10.0765 - x * SI + y * CO; return (lat ? [24 - a, 24 - b] : [a, b]).map(s4).join(" "); }, c = (x, y) => `A3.6667 3.6667 0 0 1 ${p(x, y)}`, k = 4.3333; return `M${p(-k, -8)}L${p(k, -8)}${c(8, -k)}L${p(8, k)}${c(k, 8)}L${p(-k, 8)}${c(-8, k)}L${p(-8, -k)}${c(-k, -8)}Z`; };
/** Bốn style. tren(màu): phần vẽ thêm trên tờ trước; lo: lỗ khoét trong tờ trước ở Fill. */
export const veXien = (lat = false, tren = () => "", lo) => {
  const T = lat ? to("truoc", 3, 3, 14) : to("truoc", 7, 7, 14), sau = (c, e) => khoet(T.den(e), net("sau", SAU[+lat], c) + KHUC.map((P, i) => net("p" + "ab"[i], noi(P, lat), c, AN)).join(""), "s");
  return {
    outline: sau(2, 0) + T.net(1) + tren(2), "outline-duo": mo(0.3, T.to(0, 2)) + sau(1, 0) + T.net(1) + tren(1),
    fill: sau(2, 1) + (lo ? khoet(lo, T.to(1, 1), "l") : T.to(1, 1)), "fill-duo": mo(0.4, T.to(1, 2)) + khoet(T.den(1), mang("sau", KIN(lat)), "s") + tren(1),
  };
};
/** k: { truoc, sau, ...bộ phận khác } kênh từng tờ, `o` mặc định là tâm tờ; moc: [khung bắt đầu mọc, mọc đủ, bắt đầu rút, rút hết]. Mốc đếm bằng khung 60 Hz. */
export const xien = (dur, lat, moc, k) => {
  const [a, b, c, d] = moc, noiThem = { o: "12 12", up: "sau", d: k60(`0L 1, ${a}L 1, ${b}S 0, ${c}L 0, ${d}S 1`), op: k60(`${a}L 0, ${a + 0.1}L 1, ${d}L 1, ${d + 0.1}L 0`) };
  return spec(dur, { ...Object.fromEntries(Object.entries(k).map(([n, { o, up, deu, ...v }]) => [n, { o: o ?? TAM[+lat][n].join(" "), ...(up ? { up } : {}), ...(deu ? { deu } : {}), ...Object.fromEntries(Object.entries(v).map(([x, m]) => [x, k60(m)])) }])), pa: noiThem, pb: noiThem }, { tron: true });
};
export default {
  y: "Đổi dáng: tờ trước nhìn tờ sau rồi nhún chân ngả xiên y như nó, tờ sau thấy vậy lại đứng thẳng lên cho giống tờ trước, hai đứa nhìn nhau một nhịp thấy vẫn khác, cùng giật mình trả dáng",
  spec: xien(950, false, [4, 11, 33, 44], {
    truoc: { r: "6S 4, 7L 4, 16S -19, 20S -14, 29L -14, 39S 4, 47S 0", ty: "6S .4, 7L .4, 12O -1.5, 17F .4, 21S 0, 30L 0, 34O -1, 39F .3, 45S 0", tx: "6S .7, 7L .7, 16S .5, 30L .5, 40S 0" },
    sau: { r: "15L 0, 18S -3, 26S 16, 30S 10, 33L 10, 42S -3, 49S 0", ty: "15L 0, 18S .4, 22O -1.2, 27F .2, 31S 0, 33L 0, 37O -.8, 42F .2, 48S 0", tx: "18L 0, 27S -.3, 33L -.3, 42S 0" },
  }),
  ve: veXien(),
};
