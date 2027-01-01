import { spec, mang } from "./_dung.mjs";
import { dongHo, veDongHo, muot, em } from "./clock-rotate-clockwise.mjs";
import { quay, deu } from "./circle-dashed-clock.mjs";
import { khung } from "./file.mjs";
import { nhe } from "./download-2.mjs";
export const C = { a: { goc: 202.27, dai: 247.73, h: -1 } };
/** Bốn chấm theo thứ tự mũi gặp, [góc, x, y]. */
const CHAM = [[180, 2.3333, 12], [157.5, 3.0693, 15.6986], [135, 5.164, 18.836], [112.5, 8.3013, 20.9307]], RAD = Math.PI / 180;
/** Mũi ăn chấm, đuôi nhả chấm. Q: góc vòng theo thời gian; s, x, y: cỡ và độ dời của cả đồng hồ; van: chấm vọt ra ngoài bao nhiêu khi sắp bị ăn và khi vừa nhả. */
export const anNha = (dur, Q, { s = () => 1, x = () => 0, y = () => 0, van = 0 } = {}) => {
  const luc = (g) => { let t = 0; while (Q(t) > g && t < dur) t += 0.5; return t; };
  return nhe(Object.fromEntries(CHAM.map(([g, cx, cy], i) => {
    // Mũi (nửa nét 1) chạm mép chấm (bán kính 1) khi còn cách 11,8 độ; đuôi cách chấm 11,8 độ thì chấm đã lọt hẳn ra ngoài.
    const t0 = luc(-(202.27 - g - 12)), t1 = Math.max(t0 + 34, luc(-(202.27 - g - 1))), t2 = luc(-269) + 45 * i, t3 = t2 + 42; // đuôi nhả từng chấm cách nhau 45 ms
    const co = quay([[0, 1], [t0, 1, muot], [t1, 0.02, muot], [t2, 0.02, muot], [t3, 1.25, (u) => u], [t3 + 90, 1, muot], [dur, 1, muot]]), ra = quay([[0, 0], [Math.max(1, t0 - 60), 0, muot], [t0, van, em], [t1, 0, muot], [t2, 0, muot], [t3, van, em], [t3 + 110, 0, muot], [dur, 0, muot]]);
    return ["h" + i, khung(dur, `${cx} ${cy}`, undefined, (t) => { const k = s(t), r = 9.6667 * k + ra(t), c = Math.cos(g * RAD), d = Math.sin(g * RAD); return { tx: 12 + r * c - cx + x(t), ty: 12 + r * d - cy + y(t), s: k * co(t) }; }, [t0, t1, t2, t3].filter((t) => t > 0 && t < dur))];
  })));
};
export const veCham = (c) => CHAM.map(([, x, y], i) => mang("h" + i, `M${x - 1} ${y}a1 1 0 1 1 2 0 1 1 0 1 1-2 0z`, c)).join("");
const DUR = 1000, S = quay([[0, 1], [110, 0.946, muot], [690, 0.946, muot], [850, 1, muot], [DUR, 1, muot]]);
/** Bốn miếng đớp: chạy tới theo bốn nhịp, nhịp nào cũng gần khựng rồi mới vồ. */
export const dop = (u) => u - (0.85 * Math.sin(8 * Math.PI * u)) / (8 * Math.PI);
/** Phóng vù: bật nhanh, chạy đều, hãm dài. */
export const vut = (u, a = 0.08, b = 0.4) => { const v = 1 / (1 - (a + b) / 2); return u < a ? (v * u * u) / (2 * a) : u > 1 - b ? 1 - (v * (1 - u) ** 2) / (2 * b) : v * (u - a / 2); };
/** Hai ngạnh cụp thêm mỗi lần đớp. */
export const nhai = (dur, a, b, c, d) => (t) => (t < a ? 6 * muot(t / a) : t < b ? 6 + 3 * Math.sin((4 * Math.PI * (t - a)) / (b - a)) ** 2 : t < c ? 6 : t < d ? 6 * (1 - muot((t - c) / (d - c))) : 0);
const VONG = quay([[0, 0], [115, 10, em], [385, -88, dop], [680, -366, vut], [850, -360, muot], [DUR, -360, muot]]);
export default {
  y: "Mũi tên là cái miệng háu ăn: lùi lấy đà rồi chạy ngược, đớp từng nhịp nuốt lần lượt bốn chấm thời gian trước mặt, no rồi phóng vù vòng qua đỉnh về chỗ thì đuôi nhả lại từng chấm phía sau, kim phút bị kéo quay lùi theo",
  spec: spec(DUR, { ...dongHo(DUR, C, {
    a: { quay: VONG, duoi: "115S 5, 180L 5, 300S 0", cup: nhai(DUR, 115, 385, 700, 860), gai: "110S .14, 700L .14, 860G 0" },
    phut: quay([[0, 0], [125, 16, em], [145, 16, em], [385, -62, dop], [725, -367, (u) => deu(u, 0.2)], [875, -360, muot], [DUR, -360, muot]]), gio: "120S -6, 540L -6, 610O 18, 740S -3, 870G 0", nphut: "110S .1, 690L .1, 850G 0", ngio: "110S .38, 690L .38, 850G 0", s: S,
  }), ...anNha(DUR, VONG, { s: S }) }, { tron: true }),
  ve: veDongHo(C, { vongDam: true, them: veCham, nghi: {
    net: "M12 21.667c5.339 0 9.667-4.328 9.667-9.667S17.339 2.333 12 2.333c-4 0-7.433 2.43-8.902 5.894M2.5067 4.4067L3.0507 8.3333 6.976 7.7907", kim: "M12 6.333V12l4.333 3",
    to: "M12 1.3333c-3.3149 0-6.3576 1.5348-8.3488 4.0492l-.1544-1.1129c-.0755-.5475-.5761-.9356-1.1276-.8528-.5469.0755-.9291.5807-.8528 1.1276l.5443 3.9264c.0691.5007.4973.8627.9889.8627q.0685-.0001.138-.0091l3.9251-.5423c.5475-.0761.9297-.5807.8541-1.1276-.0768-.5475-.5885-.9291-1.1276-.8541l-1.9424.2685c1.5984-2.304 4.2215-3.7353 7.1033-3.7353 4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1c5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333",
    kimTo: "M12 5.3333c-.5521 0-1 .4479-1 1V12c0 .3281.1608.6355.4309.8223l4.3333 3a.99.99 0 0 0 .5684.1777.998.998 0 0 0 .8229-.4309c.3144-.4537.2012-1.0768-.2532-1.3913l-3.9024-2.7019V6.3334c0-.5521-.4479-1-1-1Z",
  } }),
};
