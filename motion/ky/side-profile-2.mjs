import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const lat = (d) => d.replace(/([MLHVCZ])([^MLHVCZ]*)/g, (_, k, s) => k + (s.match(/-?[\d.]+/g) || []).map((v, i) => (k === "V" || (k !== "H" && i % 2) ? v : +(24 - v).toFixed(4))).join(" "));
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const NET = "M3 21.6667V18.3333H5.1853C6.584 18.3333 7.744 17.2533 7.8453 15.8587L7.9947 13.8013L10 13L8 10.3333C8 6.6053 5.4507 3.4733 2 2.5853";
const NEN = "M2.0116 2.8031L1.3333 2.5836L1.3333 20C1.3333 20.7364 1.9303 21.3333 2.6667 21.3333H3.3333V18.3333H5.1853C6.584 18.3333 7.744 17.2533 7.8453 15.8587L7.9947 13.8013L10 13L8 10.3333C8 6.6053 5.4507 3.4733 2 2.5853Z";
const DAC = "M10.8 12.4L8.9947 9.992C8.8467 6.0267 6.1147 2.612 2.2653 1.6213L1.932 1.5307C1.6293 1.4507 1.308 1.5107 1.0613 1.7C.8147 1.8893 .668 2.1827 .668 2.4947V21.6667C.668 22.2187 1.116 22.6667 1.668 22.6667H3.0013C3.5533 22.6667 4.0013 22.2187 4.0013 21.6667V19.3333H5.188C7.1013 19.3333 8.708 17.8387 8.844 15.932L8.948 14.4987L10.372 13.9293C10.6613 13.8147 10.88 13.5707 10.9627 13.2707C11.0467 12.9707 10.988 12.6493 10.8 12.4Z";
const M1 = tron(4.3333, 9.6667, 1), M2 = tron(19.6667, 9.6667, 1), T1 = tron(5.3333, 9.3333, 1.3333), T2 = tron(18.6667, 9.3333, 1.3333);
export const DUR = 920;
const doi = (s) => s.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, v) => `${c} ${+v && !d ? "-" : ""}${v}`);
const tre = (s, n) => s.replace(/^( *)(\d+)|, *(\d+)/g, (_, a, x, y) => (x ? `${+x + n}` : `, ${+y + (+y < 440 ? n : 0)}`));
/** Mặt phải là bóng gương của mặt trái, đến trễ n ms lúc ghé vào, bật ra cùng lúc. */
export const haiMat = ({ mat: { r, tx, ty, ...co }, mi }, n = 35) => spec(DUR, {
  m1: { o: "3 21.6667", r, tx, ty, ...co }, m2: { o: "21 21.6667", r: doi(tre(r, n)), tx: doi(tre(tx, n)), ty: tre(ty, n), ...Object.fromEntries(Object.entries(co).map(([k, v]) => [k, tre(v, n)])) },
  n1: { o: "4.8333 9.5", up: "m1", ...mi }, n2: { o: "19.1667 9.5", up: "m2", ...mi },
});
const net1 = net("m1", NET) + mang("n1", M1), net2 = (c) => net("m2", lat(NET), c) + mang("n2", M2, c);
export default {
  y: "Hai gương mặt từ từ ghé vào nhau, nhắm mắt lúc hai mũi gần chạm, rồi giật mình bật ngửa ra, mắt mở to",
  spec: haiMat({
    // Hai đầu thu nhẹ quanh gáy trong nhịp ghé vào, nhờ vậy có chỗ bật ngửa hẳn ra mà vẫn trong khung.
    mat: { r: "130O -2.5, 160L -2.5, 350G 8, 440L 8, 585O -7, 640L -7, 790G .6, 890G 0", tx: "130O .4, 160L .4, 350G .6, 440L .6, 585O 1.2, 640L 1.2, 790G .1, 890G 0", ty: "160L 0, 350G -.6, 440L -.6, 585O -1.6, 640L -1.6, 790G 0", s: "130O .98, 160L .98, 350G .86, 440L .86, 640L .86, 850G 1" },
    mi: { sy: "270L 1, 350S .45, 440L .45, 500O 1.3, 660L 1.3, 800G 1", sx: "270L 1, 350S 1.4, 440L 1.4, 500O 1.2, 660L 1.2, 800G 1" },
  }),
  ve: {
    outline: net1 + net2(2),
    "outline-duo": mo(0.3, mang("m1", NEN, 2), mang("m2", lat(NEN), 2)) + net1 + net2(1),
    fill: khoet(den("n1", T1), mang("m1", DAC), "a") + khoet(den("n2", T2), mang("m2", lat(DAC), 2), "b"),
    "fill-duo": khoet(den("n1", T1), mang("m1", DAC), "a") + khoet(den("n2", T2), mang("m2", lat(DAC), 2, 'opacity=".4"'), "b"),
  },
};
