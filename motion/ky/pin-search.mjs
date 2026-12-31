import { spec, track, net, mang, den } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { veGhim } from "./pin-clock.mjs";
import { TRAI, haiNet, lienNet, theo } from "./pin-pen.mjs";
const KINH = "M18 21C19.6573 21 21 19.6573 21 18C21 16.3427 19.6573 15 18 15C16.3427 15 15 16.3427 15 18C15 19.6573 16.3427 21 18 21Z", CAN = "M20.12 20.12L22.3333 22.3333";
// Hai bản tô: hình kính của Fill thấp hơn bản nét 0,6667, của Fill Duo cao hơn 0,6667.
const KINHT = (y) => `M18 ${y - 4}C15.7904 ${y - 4} 14 ${y - 2.2096} 14 ${y}C14 ${y + 2.2096} 15.7904 ${y + 4} 18 ${y + 4}C18.7419 ${y + 4} 19.4365 ${y + 3.7981} 20.032 ${y + 3.4464}L21.6263 ${y + 5.0405}C22.0168 ${y + 5.431} 22.6499 ${y + 5.431} 23.0404 ${y + 5.0405}C23.4309 ${y + 4.65} 23.4309 ${y + 4.0168} 23.0404 ${y + 3.6264}L21.4463 ${y + 2.0321}C21.7981 ${y + 1.4366} 22 ${y + 0.742} 22 ${y}C22 ${y - 2.2096} 20.2096 ${y - 4} 18 ${y - 4}ZM16 ${y}C16 ${y - 1.105} 16.8949 ${y - 2} 18 ${y - 2}C19.1051 ${y - 2} 20 ${y - 1.105} 20 ${y}C20 ${y + 1.1052} 19.1051 ${y + 2} 18 ${y + 2}C16.8949 ${y + 2} 16 ${y + 1.1052} 16 ${y}Z`;
const TAM = { "": 18, T: 18.6667, D: 17.3333 };
/** Ba bản của kính (Outline, Fill, Fill Duo) cùng một đường đi. di(t): tx, ty; r, s: dãy mốc kính nghiêng, phồng; ho: dãy mốc co giãn khoảng hở quanh kính. */
export const kinhGhim = (dur, { di, r, s, ho }, moc = []) => {
  const R = track("r", r, dur), S = track("s", s, dur);
  return Object.fromEntries(Object.entries(TAM).flatMap(([h, y]) => { const k = khung(dur, `18 ${y}`, undefined, (t) => { const { r: q, ...d } = di(t, h); return { ...d, r: q + tai(R, t), s: tai(S, t) }; }, moc); delete k.up; return [["kinh" + h, k], ["quang" + h, { o: `18 ${y}`, up: "kinh" + h, s: ho }]]; }));
};
/** Kính đi một vòng: len là chỗ xa nhất so với lúc nghỉ, vao là quãng ghé về phía ghim lúc đi, ra là phần của quãng đó lúc về. da: dãy mốc kính lùi chéo ra ngoài lấy đà; buong: lên cao thì cán buông xuống thêm mấy độ. */
export const vongKinh = (dur, { T0, T1, len: [LX, LY], vao: [VX, VY], ra, da = "0L 0", buong = 0 }) => {
  const DA = track("tx", da, dur);
  return (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), g = 2 * Math.PI * e, a = (1 - Math.cos(g)) / 2, w = Math.sin(g) * (e < 0.5 ? 1 : ra), l = tai(DA, t); return { tx: LX * a + VX * w + l, ty: LY * a + VY * w + l, r: buong * a ** 1.5 }; };
};
/** Hai nét ghim né khoảng hở quanh kính; k: kết quả của kinhGhim. */
export const lienKinh = (dur, than, k) => {
  const M = theo(dur, k.kinh), S = track("s", k.quang.s, dur);
  return lienNet(dur, { than, hinh: (t) => { const m = M(t); return [{ d: [m([18, 18])], r: 6 * m.s * tai(S, t) }, { d: [m([20.12, 20.12]), m([22.3333, 22.3333])], r: 3 * m.s }]; }, phai: [18.9541, 11.0964], chan: [11.8555, 21.2825], chan2: [12.1317, 21.124] });
};
const DUR = 940;
const than = { o: "11 22.6667", r: "120L 0, 300O -4.8, 455L -4.6, 640S 1.4, 760G -.4, 870G 0" };
const KINHS = kinhGhim(DUR, { di: vongKinh(DUR, { T0: 120, T1: 600, len: [1.3, -2.7], vao: [-1.2, -0.5], ra: 0.5, buong: 36, da: `2L -.16, ${DUR - 2}L -.16, ${DUR - 1}L 0` }), r: "120O -9, 260G 0, 480L 0, 610G -5, 720G 1, 830G 0", s: "120O .88, 280G 1.05, 440L 1.05, 610G .94, 760G 1", ho: "120L 1, 250G .82, 480L .82, 600G 1" }, [2, DUR - 2, DUR - 1]);
export default {
  y: "Kính lúp lia một vòng sát bên cây ghim để dò, cây ghim ngả người né ra, lỗ tròn như con mắt đảo theo kính từ dưới lên, kính về chỗ thì ghim đứng thẳng lại",
  spec: spec(DUR, {
    than, vong: { o: "11 10.3333", up: "than", tx: "120L 0, 270G -.3, 430S .9, 520L .8, 680S -.3, 800G 0", ty: "120L 0, 230O .5, 280L .45, 430S -.8, 520L -.7, 690S .25, 810G 0" },
    ...lienKinh(DUR, than, KINHS), ...KINHS,
  }, { tron: true }),
  ve: (() => {
    const ho = (h) => den("quang" + h, `M18 ${TAM[h] - 6}a6 6 0 1 0 0 12a6 6 0 1 0 0-12`) + netDen("kinh" + h, `M20.12 ${TAM[h] + 2.12}L22.3333 ${TAM[h] + 4.3333}`, 6);
    return veGhim({
      vien: Array(2).fill("M11 2.3333" + TRAI), ho: ho(""), hoT: ho("T"), hoD: ho("D"),
    }, (c, s) => (s === "outline" ? haiNet("M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333C19 10.5915 18.9751 10.8435 18.9541 11.0964", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.2396 21.5912 11.5327 21.4573 11.8555 21.2825")
      : s === "outline-duo" ? haiNet("M11 2.3333C15.4183 2.3333 19.3605 6.0496 18.9755 11.0702", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.3059 21.57 11.6967 21.3805 12.1317 21.124", "chan2") : "")
      + (s === "fill" ? mang("kinhT", KINHT(TAM.T), c, 'fill-rule="evenodd"') : s === "fill-duo" ? mang("kinhD", KINHT(TAM.D), c, 'fill-rule="evenodd"') : net("kinh", KINH + CAN, c)));
  })(),
};
