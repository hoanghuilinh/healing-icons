import { spec, net, mang } from "./_dung.mjs";
const DIA = "M9 13.25C11.3472 13.25 13.25 11.3472 13.25 9C13.25 6.65279 11.3472 4.75 9 4.75C6.65279 4.75 4.75 6.65279 4.75 9C4.75 11.3472 6.65279 13.25 9 13.25Z", DIAT = "M9 4a5 5 0 1 0 0 10a5 5 0 1 0 0-10";
// Tám tia theo chiều kim đồng hồ từ 12 giờ, mỗi tia vẽ từ trong ra ngoài: d gần 1 là còn một chấm sát đĩa, d về 0 là vươn đủ dài.
const TIA = [["M9 2.25V1.25", 0, -1], ["M13.773 4.227L14.48 3.52", 1, -1], ["M15.75 9H16.75", 1, 0], ["M13.773 13.773L14.48 14.48", 1, 1], ["M9 15.75V16.75", 0, 1], ["M4.227 13.773L3.52 14.48", -1, 1], ["M2.25 9H1.25", -1, 0], ["M4.227 4.227L3.52 3.52", -1, -1]];
const so = (n) => +n.toFixed(3);
const tia = ([, x, y], i) => {
  const L = Math.hypot(x, y), t = 190 + 31 * i, di = (u) => `170G ${so(-0.9 * u)}, ${t}L ${so(-0.9 * u)}, ${t + 170}O ${so(0.38 * u)}, ${t + 300}G ${so(-0.08 * u)}, 850G 0`;
  return { o: "9 9", d: `170G .97, ${t}L .97, ${t + 150}O 0`, ...(x ? { tx: di(x / L) } : {}), ...(y ? { ty: di(y / L) } : {}) };
};
const tias = (c) => TIA.map(([d], i) => net(`t${i}`, d, c)).join("");
export default {
  y: "Mặt trời thu mình, tám tia co lại thành chấm nắng sát đĩa, rồi phóng ra lần lượt quanh vòng theo chiều kim đồng hồ, đĩa bừng lên theo",
  spec: spec(900, {
    dia: { o: "9 9", s: "170G .85, 230G .85, 420G .88, 560O 1.05, 700G .985, 830G 1" },
    ...Object.fromEntries(TIA.map((v, i) => [`t${i}`, tia(v, i)])),
  }),
  ve: {
    outline: tias(2) + net("dia", DIA),
    "outline-duo": mang("dia", DIA, 2, 'opacity=".3"') + tias(1) + net("dia", DIA),
    fill: tias(2) + mang("dia", DIAT),
    "fill-duo": tias(1) + mang("dia", DIA, 2, 'opacity=".4"'),
  },
};
