import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { danh, veSet } from "./folder-bolt.mjs";
const NHA = "M3.145 5.95L8.395 1.96C8.753 1.688 9.248 1.688 9.605 1.96L14.855 5.95C15.104 6.139 15.25 6.434 15.25 6.746V14.25C15.25 15.355 14.355 16.25 13.25 16.25H4.75C3.645 16.25 2.75 15.355 2.75 14.25V6.746C2.75 6.433 2.896 6.139 3.145 5.95Z";
const NHAT = "M7.94127 1.3628C8.56694 .88743 9.4333 .886554 10.0591 1.36311L15.3088 5.35286C15.7448 5.68397 16 6.20006 16 6.74598V14.25C16 15.7692 14.7692 17 13.25 17H4.75C3.23079 17 2 15.7692 2 14.25V6.74598C2 6.19865 2.2559 5.68344 2.69155 5.35258L7.94127 1.3628Z";
const SET = "M9.917 10.25H7L9 7L8.083 9.75H11L9 13L9.917 10.25Z";
const DUR = 900, T = 325, HAI = T + 190;
// Nhát đầu hất bên phải nhà lên quanh góc đáy trái, nhát hai hất bên trái quanh góc đáy phải. Âm là đứng trên góc trái, dương là góc phải.
const LAC = track("r", `${T + 45}L 0, ${T + 135}O -6, ${T + 150}L -6, ${HAI + 45}F 0, ${HAI + 125}O 4.2, ${HAI + 235}F 0`, DUR), LUN = track("sy", `${HAI + 233}L 1, ${HAI + 285}O .95, ${HAI + 360}G 1`, DUR);
const RONG = 12.5, sin = (r) => Math.sin((r * Math.PI) / 180);
const S = danh(DUR, 9, 13, T, { rx: -0.25, ry: -2.1, ng: -8, le: 0 });
export default {
  y: "Tia sét rút lên sát mái rồi đánh thẳng xuống sàn, một bên nhà bị hất nảy lên, nhát thứ hai nhẹ hơn hất bên kia, nhà lập bập đổi chân rồi đứng yên",
  spec: spec(DUR, {
    set: S,
    nha: khung(DUR, "2.75 17", undefined, (t) => { const r = tai(LAC, t); return { r, ty: r > 0 ? -RONG * sin(r) : 0, sy: tai(LUN, t) }; }),
  }, { tron: true }),
  ve: {
    outline: net("nha", NHA) + veSet(SET, 2),
    "outline-duo": mang("nha", NHA, 2, 'opacity=".3"') + net("nha", NHA) + veSet(SET, 1),
    fill: khoet(den("set", SET, 'stroke="#000" stroke-width="1.5" stroke-linejoin="round"'), mang("nha", NHAT)),
    "fill-duo": mang("nha", NHAT, 2, 'opacity=".4"') + veSet(SET, 1),
  },
};
