import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { sauMay, cungGoc, MAY, MAYT, DIAMAY } from "./moon-cloud.mjs";
const TAM = [12, 10.9893], R = 4.9893, O = "12 10.9893", YEN = "M7.0107 10.6667c.172-2.6053 2.34-4.6667 4.9893-4.6667s4.8173 2.06 4.9893 4.6667", GO = "M15.4467 16.6653c.3187-.5507.792-1.0027 1.36-1.296";
// Năm tia từ trái sang phải, mỗi tia vẽ từ trong ra ngoài. Thứ hai là góc xếp lại (độ), thứ ba là hướng ra ngoài.
const TIA = [["M3.6667 11H2.3333", 1, [-1, 0]], ["M6.108 5.108L5.164 4.164", 0.5, [-0.7071, -0.7071]], ["M12 2.6667V1.3333", 0, [0, -1]], ["M17.892 5.108L18.836 4.164", -0.5, [0.7071, -0.7071]], ["M20.3333 11H21.6667", -1, [1, 0]]];
const n3 = (v) => +v.toFixed(3);
/** Mặt trời mọc sau mây. mt, may: dãy mốc của mặt trời và mây; gap: tia xếp vào bao nhiêu độ; xoe: [lúc tia đầu bung, cách nhau]; vuon: tia phóng quá ra bao xa (hàm theo số thứ tự). */
export const moc = (dur, { mt, may, gap, day, xoe: [t0, cach], vuon, ve }) => {
  const vat = { o: O, ...mt }, m = { o: "12 22.6667", ...may };
  // Tia không phình theo đĩa: chỉ đi theo độ cao.
  const tia = ([, g, [x, y]], i) => { const t = t0 + cach * i, u = vuon(i), k = (v) => `${t}L 0, ${t + 150}O ${n3(v * u)}, ${t + 180}L ${n3(v * u)}, ${ve}G 0`; return { o: O, up: "tia", d: `${day}O .6, ${t}L .6, ${t + 130}O 0`, ...(g ? { r: `${day}O ${n3(gap * g)}, ${t}L ${n3(gap * g)}, ${t + 170}O ${n3(-0.09 * gap * g)}, ${ve}G 0` } : {}), ...(x ? { tx: k(x) } : {}), ...(y ? { ty: k(y) } : {}) }; };
  return { mt: vat, tia: { o: O, ty: mt.ty }, may: m, ...sauMay(dur, { tam: TAM, r: R, vat, may: m, dia: DIAMAY, cung: { cT: { a: -86, g: -160, ho: 2.803 }, cP: { a: -94, g: 160, ho: 2.803 } } }), ...Object.fromEntries(TIA.map((v, i) => [`t${i}`, tia(v, i)])) };
};
const tias = (c) => TIA.map(([d], i) => net(`t${i}`, d, c)).join(""), vong = (c) => net("yen", YEN, c) + net("cT", cungGoc(TAM, R, -86, -160), c, AN) + net("cP", cungGoc(TAM, R, -94, 160), c, AN);
const dia = (r) => `M12 ${n3(TAM[1] - r)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const DUR = 900;
export default {
  y: "Mặt trời lặn xuống sau lưng mây, năm tia nắng xếp lại như cánh quạt, rồi mặt trời nhô lên, tia nắng xoè ra lần lượt từ trái sang phải, mây lún xuống nhường chỗ rồi phồng lại",
  spec: spec(DUR, moc(DUR, {
    mt: { ty: "165O 1.4, 195L 1.4, 430O 0", s: "195L 1, 430O 1.07, 640G .99, 780G 1" },
    may: { ty: "165O 0, 195L 0, 420O .95, 650G -.2, 800G 0", sy: "165O 1.01, 195L 1.01, 420O .92, 650G 1.02, 800G 1", sx: "165O .97, 195L .97, 420O 1.01, 650G .995, 800G 1" },
    gap: 24, day: 165, xoe: [205, 45], vuon: (i) => [1, 1.3, 0.15, 1.3, 1][i], ve: 740,
  }), { tron: true }),
  ve: {
    outline: tias(2) + vong(2) + net("may", MAY) + net("may", GO),
    "outline-duo": khoet(den("may", MAY), mang("mt", dia(4.9893), 2, 'opacity=".3"')) + tias(1) + vong(1) + net("may", MAY) + net("may", GO),
    fill: tias(2) + vong(2) + mang("may", MAYT),
    "fill-duo": tias(1) + mang("may", MAYT, 2, 'opacity=".4"') + khoet(den("may", MAYT), mang("mt", dia(6))),
  },
};
