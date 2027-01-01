import { spec, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { NGHI, ten, veBo } from "./arrows-opposite-direction-x.mjs";
const A = ten("a", [14.3333, 9.6667], [20.3333, 3.6667], [[20.3333, 9.6667], [14.3333, 3.6667]], { xoe: true });
const B = ten("b", [9.6667, 14.3333], [3.6667, 20.3333], [[9.6667, 20.3333], [3.6667, 14.3333]], { xoe: true });
export const NEN = mang("nen", "M6.6667 4H17.3333A2.6667 2.6667 0 0 1 20 6.6667V17.3333A2.6667 2.6667 0 0 1 17.3333 20H6.6667A2.6667 2.6667 0 0 1 4 17.3333V6.6667A2.6667 2.6667 0 0 1 6.6667 4Z", 2, 'fill-opacity=".3" data-stroke="none"');
/** Khối vuông bị bóp dọc đường chéo của hai tên (bop dưới 1 là dẹt), phình theo đường chéo kia. */
const bopCheo = (dur, bop) => {
  const T = track("s", bop, dur);
  return khung(dur, "12 12", undefined, (t) => {
    // Đối xứng quanh đường chéo nên ma trận là [a b; b a].
    const p = tai(T, t), q = 1 + (1 - p) * 0.55, a = (p + q) / 2, b = (q - p) / 2, sx = Math.hypot(a, b);
    return { r: (Math.atan2(b, a) * 180) / Math.PI, k: (Math.atan2(2 * a * b, a * a - b * b) * 180) / Math.PI, sx, sy: (a * a - b * b) / sx };
  });
};
/** Hai tên lao vào nhau; a, b: { mui, duoi, xoe }. */
export const cam = (dur, a, b, bop) => spec(dur, { ...NGHI(dur), nen: bopCheo(dur, bop), ...A.di(dur, a), ...B.di(dur, b) }, { tron: true });
export default {
  y: "Hai tên dang ra hai góc rồi cắm phập vào giữa, thân dồn ngắn, ngạnh bạt ngang vì va mạnh, khối phía sau bị ép dẹt, rồi cả hai dội bật ra",
  spec: cam(860,
    { mui: "150O -1.9, 185L -1.9, 330F 1.85, 395L 1.85, 560O -1.5, 700G .25, 820G 0", duoi: "150O -1.9, 185L -1.9, 345F 3.5, 395L 3.5, 560O -1.7, 700G .25, 820G 0", xoe: "200L 0, 320F -6, 375S 15, 405L 15, 540G -7, 700G 0" },
    { mui: "165O -1.9, 200L -1.9, 332F 1.85, 395L 1.85, 575O -1.5, 715G .25, 830G 0", duoi: "165O -1.9, 200L -1.9, 347F 3.5, 395L 3.5, 575O -1.7, 715G .25, 830G 0", xoe: "205L 0, 322F -6, 377S 15, 407L 15, 550G -7, 715G 0" },
    "150O 1.05, 330L 1.05, 390O .8, 420L .8, 575G 1.07, 740G .99, 830G 1"),
  ve: veBo([
    { phu: true, net: "M9.6667 20.3333V14.3333H3.6667M9.6667 14.3333 3.6667 20.3333", dong: B.net, to: "M9.6667 13.3333H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h3.5853l-4.2933 4.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.2933-4.2933v3.5853c0 .552.448 1 1 1s1-.448 1-1v-6c0-.552-.448-1-1-1Z" },
    { net: "M20.3333 9.6667H14.3333V3.6667M14.3333 9.6667 20.3333 3.6667", dong: A.net, to: "M20.3333 8.6667h-3.5853l4.2933-4.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-4.2933 4.2933V3.6667c0-.552-.448-1-1-1s-1 .448-1 1V9.6667c0 .552.448 1 1 1h6c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  ], NEN),
};
