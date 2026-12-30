import { spec, net, mang, mo } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { deu, quay } from "./circle-dashed-clock.mjs";
const DUR = 1000, em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), nhip = (u) => deu(u, 0.32);
// Kim nhảy bốn nhịp, mỗi nhịp một góc tư, chững một khung ở 3, 6, 9 rồi 12 giờ.
const MOC = [[0, 0], [130, -22, em], [165, -22, em], [307, 90, nhip], [322, 90, nhip], [437, 180, nhip], [452, 180, nhip], [567, 270, nhip], [582, 270, nhip], [700, 366, nhip], [830, 360, muot]], KIM = quay(MOC);
const chi = (g) => { let t = 165; while (t < 700 && KIM(t) < g) t++; return t; };
// Chấm: cả vòng rút vào lấy đà, kim chỉ tới chấm nào thì chấm đó bật ra ngoài rồi về chỗ; bốn chấm ở góc tư bật mạnh nhất.
const cham = Array.from({ length: 16 }, (_, k) => { const g = 22.5 * k, a = (g * Math.PI) / 180, T = chi(k ? g : 356) - 12; return { n: `c${k}`, x: 9 + 7.25 * Math.sin(a), y: 9 - 7.25 * Math.cos(a), dx: Math.sin(a), dy: -Math.cos(a), dich: quay([[0, 0], [130, -0.65, em], [T, -0.65, em], [T + 75, k % 4 ? 0.5 : 0.8, em], [T + 105, k % 4 ? 0.5 : 0.8, em], [T + 255, k % 4 ? -0.08 : -0.12, muot], [T + 330, 0, muot]]) }; });
const f = (v) => +v.toFixed(3), vong = (c) => cham.map(({ n, x, y }) => mang(n, `M${f(x)} ${f(y - 0.75)}a.75 .75 0 1 0 0 1.5a.75 .75 0 1 0 0-1.5`, c)).join(""), kim = (c) => net("gio", "M9 9L12.25 11.25", c) + net("phut", "M9 4.75V9", c);
export default {
  y: "Vòng chấm rút vào lấy đà, kim phút nhảy tích tắc bốn nhịp qua 3, 6, 9 rồi 12 giờ, chỉ tới đâu chấm ở đó bật ra ngoài rồi thu về",
  spec: spec(DUR, {
    ...Object.fromEntries(cham.map(({ n, x, y, dx, dy, dich }) => [n, khung(DUR, `${f(x)} ${f(y)}`, undefined, (t) => { const u = dich(t); return { tx: u * dx, ty: u * dy, s: 1 + Math.max(0, u) * 0.25 }; })])),
    phut: khung(DUR, "9 9", undefined, (t) => ({ r: KIM(t) })),
    gio: khung(DUR, "9 9", undefined, (t) => ({ r: quay([[0, 0], [165, 0, em], [307, 4, nhip], [322, 4, em], [437, 8, nhip], [452, 8, em], [567, 12, nhip], [582, 12, em], [700, 16, nhip], [880, 0, muot]])(t) })),
  }, { tron: true }),
  ve: {
    outline: vong(1) + kim(2),
    "outline-duo": mang("nen", "M9 1.75a7.25 7.25 0 1 0 0 14.5a7.25 7.25 0 1 0 0-14.5", 2, 'opacity=".3"') + vong(1) + kim(1),
    fill: vong(1) + kim(2),
    "fill-duo": mo(0.4, vong(2)) + kim(1),
  },
};
