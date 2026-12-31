import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const BUT = "M4.7279 8.2723L8.9428 4.0573C9.4635 3.5367 9.4635 2.6924 8.9428 2.1717L8.1617 1.3907C7.6411 .87 6.7968 .87 6.2761 1.3907L2.0612 5.6056L1.0001 9.3335L4.7279 8.2723Z";
const BUTT = "M9.4861 1.2978L9.0389 .8506C8.1587-.0315 6.6216-.0308 5.7388 .85L1.5239 5.0648C1.4164 5.1722 1.3351 5.3024 1.2856 5.4456L.0577 9.0068C-.0673 9.3688 .0252 9.7698 .296 10.04C.4868 10.2308 .742 10.3329 1.0031 10.3329C1.1124 10.3329 1.2225 10.3153 1.3292 10.2782L4.8904 9.0504C5.0336 9.0009 5.1639 8.9196 5.2712 8.8121L9.486 4.5973C9.9268 4.1565 10.1696 3.5706 10.1696 2.9476C10.1696 2.3238 9.9269 1.738 9.4861 1.2978Z";
const BUTD = "M5.7356 .8566C6.6468-.0546 8.1242-.0546 9.0354 .8566L9.4831 1.3043C10.3943 2.2155 10.3943 3.6929 9.4831 4.6041L5.2682 8.8191C5.1609 8.9264 5.0305 9.0079 4.8871 9.0573L1.3259 10.2852C.9644 10.4099 .5634 10.3174 .2929 10.0469C.0225 9.7765-.07 9.3755 .0546 9.0139L1.2824 5.4527C1.3318 5.3092 1.4133 5.1788 1.5207 5.0715L5.7356 .8566Z";
// Cùng động từ với credit-card-pen: ngòi viết một gợn từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên. Ở đây ngòi tì xuống thùng xe nên xe trĩu theo suốt lúc viết.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 1.1333 + 3.2 * e, y: 9.6 + 1.7333 * e * (2 - e) - 0.32 * (1 - Math.cos(2 * Math.PI * e)), r: 5 - 19 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.6667, het = 1 - lui / dai[N];
const MUC = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const lo = (d) => den("but", d, 'stroke="#000" stroke-width="3.4667" stroke-linejoin="round"') + netDen("muc", MUC, 4.8, AN);
const ve = xeTai({
  v: 0.6667, vD: 0.6661, noc: 13.1936, vai: 13.3333,
  nen: [1, "M1 12.3307C1.274 12.3309 1.5505 12.2958 1.8216 12.2187L5.5495 11.1575L5.7318 11.099C6.1529 10.9493 6.5345 10.7076 6.849 10.3932L11.0638 6.1784C11.1628 6.0704 11.2667 5.9651 11.3594 5.8516C11.7882 5.3258 12.0732 4.7231 12.2187 4.0951", 4.0951],
  to: "M0 12.1607C.3223 12.2744 .6612 12.3329 1.0031 12.3329C1.3266 12.3329 1.6611 12.2798 1.9857 12.1674L5.5434 10.9407C5.972 10.7927 6.3637 10.5481 6.6863 10.2254L10.9002 6.0115C11.6243 5.2874 12.0632 4.3435 12.1526 3.3333",
  toD: "M0 12.1683C.6279 12.3901 1.3244 12.4013 1.9779 12.1759L5.539 10.9481C5.9695 10.7997 6.3605 10.5552 6.6824 10.2333L10.8973 6.0183C11.6468 5.2689 12.0644 4.3131 12.15 3.3338",
  ho: lo(BUTT), hoD: lo(BUTD),
}, (c, s) => (/fill/.test(s) ? mang("but", s === "fill" ? BUTT : BUTD, c) : (s === "outline-duo" ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
// Thân bút hạ vào lòng thùng xe nên nền nhạt Outline Duo cũng hở theo bút.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(lo(BUTT), g, "n"));
const xe = nhunXe(195, { v: 0.6667, lun: 2, chui: 1.6, nay: 0.4, dai: 345, giu: 35, ve: 130 });
// Xe bị ghì lâu nên buồng lái về đúng tầm thùng xe trong lúc giữ, đáy xe không gãy bậc.
xe.cabin.ty = "195L 0, 285S -.5333, 520G 0, 595L 0, 660S .3333, 760G -.16, 880G 0";
// Nóc xe ngả ra xa thân bút trong lúc viết.
xe.than.k = "195L 0, 495S -5, 575L -5, 705G 0";
xe.than.sx = "2L .987, 195L .987, 495S .968, 575L .968, 705G .985, 898L .987, 899.3L 1";
export default {
  y: "Bút tì xuống viết một nét gợn trên thùng xe, xe trĩu dần dưới ngòi bút, bút nhấc về chỗ thì xe được thả, nẩy lên quá một chút rồi đứng yên, bánh bám đất",
  spec: spec(900, {
    but: { o: "1 9.3333", tx: `2L .16, ${moc((v) => v.x - 1)}, 540L 3.3067, 660G .16, 897L .16, 899L 0`, ty: `2L .16, ${moc((v) => v.y - 9.3333)}, 540L 2, 690G .16, 897L .16, 899L 0`, s: `130O .84, 170L .84, 460G 1`, r: `${moc((v) => v.r)}, 545L -13, 700G 1, 850G 0` },
    muc: { o: "3.4667 10.6667", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 575G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 574L 1, 575L 0` },
    ...xe,
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, v + net("muc", MUC, 1, AN)])),
};
