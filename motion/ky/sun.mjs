import { spec, net, mang } from "./_dung.mjs";
const DIA = "M12 17.6667C15.1296 17.6667 17.6667 15.1296 17.6667 12C17.6667 8.8704 15.1296 6.3333 12 6.3333C8.8704 6.3333 6.3333 8.8704 6.3333 12C6.3333 15.1296 8.8704 17.6667 12 17.6667Z", DIAT = "M12 5.3333a6.6666 6.6666 0 1 0 0 13.3333a6.6666 6.6666 0 1 0 0-13.3333";
// Tám tia theo chiều kim đồng hồ từ 12 giờ, mỗi tia vẽ từ trong ra ngoài: d gần 1 là còn một chấm sát đĩa, d về 0 là vươn đủ dài.
const TIA = [["M12 3V1.6667", 0, -1], ["M18.364 5.636L19.3067 4.6933", 1, -1], ["M21 12H22.3333", 1, 0], ["M18.364 18.364L19.3067 19.3067", 1, 1], ["M12 21V22.3333", 0, 1], ["M5.636 18.364L4.6933 19.3067", -1, 1], ["M3 12H1.6667", -1, 0], ["M5.636 5.636L4.6933 4.6933", -1, -1]];
const so = (n) => +n.toFixed(3);
const tia = ([, x, y], i) => {
  const L = Math.hypot(x, y), t = 190 + 31 * i, di = (u) => `170G ${so(-1.2 * u)}, ${t}L ${so(-1.2 * u)}, ${t + 170}O ${so(0.5067 * u)}, ${t + 300}G ${so(-0.1067 * u)}, 850G 0`;
  return { o: "12 12", d: `170G .97, ${t}L .97, ${t + 150}O 0`, ...(x ? { tx: di(x / L) } : {}), ...(y ? { ty: di(y / L) } : {}) };
};
const tias = (c) => TIA.map(([d], i) => net(`t${i}`, d, c)).join("");
export default {
  y: "Mặt trời thu mình, tám tia co lại thành chấm nắng sát đĩa, rồi phóng ra lần lượt quanh vòng theo chiều kim đồng hồ, đĩa bừng lên theo",
  spec: spec(900, {
    dia: { o: "12 12", s: "170G .85, 230G .85, 420G .88, 560O 1.05, 700G .985, 830G 1" },
    ...Object.fromEntries(TIA.map((v, i) => [`t${i}`, tia(v, i)])),
  }),
  ve: {
    outline: tias(2) + net("dia", DIA),
    "outline-duo": mang("dia", DIA, 2, 'opacity=".3"') + tias(1) + net("dia", DIA),
    fill: tias(2) + mang("dia", DIAT),
    "fill-duo": tias(1) + mang("dia", DIA, 2, 'opacity=".4"'),
  },
};
