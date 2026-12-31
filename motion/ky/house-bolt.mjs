import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { danh, veSet } from "./folder-bolt.mjs";
const NHA = "M4.1933 7.9333L11.1933 2.6133C11.6707 2.2507 12.3307 2.2507 12.8067 2.6133L19.8067 7.9333C20.1387 8.1853 20.3333 8.5787 20.3333 8.9947V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V8.9947C3.6667 8.5773 3.8613 8.1853 4.1933 7.9333Z";
const NHAT = "M10.5884 1.8171C11.4226 1.1832 12.5777 1.1821 13.4121 1.8175L20.4117 7.1371C20.9931 7.5786 21.3333 8.2667 21.3333 8.9946V19C21.3333 21.0256 19.6923 22.6667 17.6667 22.6667H6.3333C4.3077 22.6667 2.6667 21.0256 2.6667 19V8.9946C2.6667 8.2649 3.0079 7.5779 3.5887 7.1368L10.5884 1.8171Z";
const SET = "M13.2227 13.6667H9.3333L12 9.3333L10.7773 13H14.6667L12 17.3333L13.2227 13.6667Z";
const DUR = 900, T = 325, HAI = T + 190;
// Nhát đầu hất bên phải nhà lên quanh góc đáy trái, nhát hai hất bên trái quanh góc đáy phải. Âm là đứng trên góc trái, dương là góc phải.
const LAC = track("r", `${T + 45}L 0, ${T + 135}O -6, ${T + 150}L -6, ${HAI + 45}F 0, ${HAI + 125}O 4.2, ${HAI + 235}F 0`, DUR), LUN = track("sy", `${HAI + 233}L 1, ${HAI + 285}O .95, ${HAI + 360}G 1`, DUR);
const RONG = 16.6667, sin = (r) => Math.sin((r * Math.PI) / 180);
const S = danh(DUR, 12, 17.3333, T, { rx: -0.3333, ry: -2.8, ng: -8, le: 0 });
export default {
  y: "Tia sét rút lên sát mái rồi đánh thẳng xuống sàn, một bên nhà bị hất nảy lên, nhát thứ hai nhẹ hơn hất bên kia, nhà lập bập đổi chân rồi đứng yên",
  spec: spec(DUR, {
    set: S,
    nha: khung(DUR, "3.6667 22.6667", undefined, (t) => { const r = tai(LAC, t); return { r, ty: r > 0 ? -RONG * sin(r) : 0, sy: tai(LUN, t) }; }),
  }, { tron: true }),
  ve: {
    outline: net("nha", NHA) + veSet(SET, 2),
    "outline-duo": mang("nha", NHA, 2, 'opacity=".3"') + net("nha", NHA) + veSet(SET, 1),
    fill: khoet(den("set", SET, 'stroke="#000" stroke-width="2" stroke-linejoin="round"'), mang("nha", NHAT)),
    "fill-duo": mang("nha", NHAT, 2, 'opacity=".4"') + veSet(SET, 1),
  },
};
