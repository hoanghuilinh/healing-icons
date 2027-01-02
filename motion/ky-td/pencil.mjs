import { spec } from "./_td.mjs";
import { net, den, khoet, AN } from "../ky/_dung.mjs";
import goc from "../ky/pencil.mjs";
const DUR = 1040, [T0, T1] = [150, 590], n2 = (v) => +v.toFixed(2), NG = [3.3333, 20.6667];
// Vết ngòi: kéo vào, thắt một vòng móc ngược chiều kim đồng hồ, rồi vuốt dài sang phải.
const [X, D, RX, RY] = [5.4, 25, 2.6, 3], duong = [];
for (let i = 0; i < 10; i++) { const u = i / 10; duong.push([-1.6 + (X + 1.6) * u, D - 2.2 * (1 - u) ** 2]); }
for (let i = 0; i < 26; i++) { const a = (2 * Math.PI * i) / 26; duong.push([X + RX * Math.sin(a) + 0.9 * (i / 26), D - RY * (1 - Math.cos(a))]); }
for (let i = 0; i <= 14; i++) { const u = i / 14; duong.push([X + 0.9 + 10.2 * u, D - 1.1 * u * u]); }
const dai = [0]; duong.slice(1).forEach((p, i) => dai.push(dai[i] + Math.hypot(p[0] - duong[i][0], p[1] - duong[i][1])));
const L = dai.at(-1), tai = (s) => { const i = Math.max(1, dai.findIndex((x) => x >= s - 1e-9)), f = (s - dai[i - 1]) / (dai[i] - dai[i - 1]); return [0, 1].map((k) => duong[i - 1][k] + (duong[i][k] - duong[i - 1][k]) * f); };
const N = 27, vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.55 * u + 0.45 * u * u * (3 - 2 * u), [x, y] = tai(L * e); return { t: n2(T0 + (T1 - T0) * u), x, y, r: 7 - 46 * e, s: L * e }; });
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "S"} ${n2(f(v))}`).join(", ");
const muc = (lui) => ({ o: "12 24", d: `0L 1, ${moc((v) => 1 - Math.max(0, v.s - lui) / L).replace("S", "L")}, 592L ${n2(lui / L)}, 700S ${n2(lui / L - 1)}`, op: `${T0 - 1}L 0, ${T0}L 1, 692L 1, 699L 0` });
const MUC = net("muc", "M" + duong.map((p) => `${n2(p[0])} ${n2(p[1])}`).join("L"), 1, AN);
// Bút che mực: nét mực bị khoét theo bóng thân bút. Bóng đi giữa nét viền (Fill Duo: sát mép thân nhạt) nên không hở kẽ.
const BONG = "M11.5392 7.7528 5.5293 13.7627c-.3333.3333-.572.7493-.6933 1.2053L3.3333 20.6653l5.6973-1.5027c.456-.12.872-.36 1.2053-.6933L20.0827 8.6253 15.376 3.9187Z";
const BONG_D = "M13.8779 4L20 9.4 10.9431 19.1764C10.4856 19.6339 9.914 19.9641 9.2857 20.1296L3.5883 21.6323C3.2442 21.7231 2.8778 21.6241 2.6262 21.3724 2.3746 21.1208 2.2756 20.7544 2.3664 20.4103L3.8691 14.7129C4.0359 14.086 4.3633 13.5144 4.8222 13.0556Z";
export default {
  y: "Bút lao xuống mép trái, viết một nét thật dài thắt một vòng móc rồi vuốt hẳn sang phải, thân bút ngả dần theo tay, rồi hất cao lên khỏi khung vòng về cắm đúng chỗ cũ",
  spec: spec(DUR, {
    but: {
      o: NG.join(" "),
      tx: `${moc((v) => v.x - NG[0])}, 750S 5, 890S -.3, 985S 0`,
      ty: `${moc((v) => v.y - NG[1])}, 760S -4.9, 890F .5, 990S 0`,
      r: `${moc((v) => v.r)}, 750S -3, 890S 2, 990S 0`,
    },
    muc: muc(0.8),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, (s === "fill-duo" ? khoet(den("but", BONG_D), MUC) : khoet(den("but", BONG), MUC)) + h.replace(/^<path data-part="mucd?"[^>]*>/, "")])),
};
