import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== Dùng chung cho play-rotate-clockwise-2 và power-lightning: vòng một ngạnh. Cung chẻ khúc dưới 10 độ (Chromium vẽ hụt nét đứt trên cung dài), vẽ từ đuôi tới mũi; ngạnh vẽ từ mũi ra nên luôn dính đầu cung. =====
const so = (n) => +n.toFixed(4), R = 9.6667, tai = (g) => `${so(12 + R * Math.cos((g * Math.PI) / 180))} ${so(12 + R * Math.sin((g * Math.PI) / 180))}`;
/** Góc quay viết theo đoạn [từ ms, tới ms, góc đầu, góc cuối, ms tăng tốc, ms hãm]: giữa đoạn quay đều nên không khung nào nhảy quá 21 độ như đường S; ngoài các đoạn thì đứng yên. */
export const quay = (dur, doan) => gonMoc((t) => {
  const i = doan.findLastIndex((x) => t >= x[0]); if (i < 0) return doan[0][2];
  const [t0, t1, a, b, p, q] = doan[i], T = t1 - t0, x = Math.min(t - t0, T), v = 1 / (T - p / 2 - q / 2);
  return a + (b - a) * (x < p ? (v * x * x) / 2 / p : x > T - q ? 1 - (v * (T - x) ** 2) / 2 / q : v * (x - p / 2));
}, dur, 0.25, doan.flatMap((x) => [x[0], x[1]]), 0, 2);
/** Một cung: duoi, mui: góc (độ, 0 ở bên phải, tăng theo kim đồng hồ; mui nhỏ hơn duoi là vòng ngược kim); canh: [x, y] đầu ngoài của ngạnh. */
export const cungNganh = (ten, duoi, mui, canh, c) => { const n = Math.ceil(Math.abs(mui - duoi) / 9.5); return net(ten, `M${tai(duoi)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${mui > duoi ? 1 : 0} ${tai(duoi + ((mui - duoi) * (i + 1)) / n)}`).join(""), c, AN) + net(ten + "n", `M${tai(mui)}L${canh.join(" ")}`, c, AN); };
/** Bộ phận. vong: { r, s, tx, ty } của cả vòng; cung: { tên: { mui: góc mũi, rut: phần đuôi rút lại (0 đến 1), tx, ty } }; nganh: ngạnh ngắn đi (0 đến 1). */
export const vongNganh = (dur, { vong, cung, nganh }) => {
  const op = hienDong(dur), am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(-x / 1.01));
  return {
    yen: yenNghi(dur), vong: { o: "12 12", ...vong },
    ...Object.fromEntries(Object.entries(cung).flatMap(([k, { mui, rut, tx, ty }]) => [[k, gon({ o: "12 12", up: "vong", tx, ty, d: am(rut), op })], [k + "n", gon({ o: tai(mui), up: "vong", tx, ty, d: nganh, op })]])),
  };
};
/** Nút phát (gần như tam giác đều nên không nghiêng quá 20 độ, kẻo đọc ra chỉ hướng khác) bị mặt đĩa cuốn đảo một vòng nhỏ bán kính xa, xuôi kim, bắt đầu về phía dưới. */
export const daoNut = (dur, t0, t1, xa) => {
  const f = (cs) => (t) => { const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))), e = u * u * (3 - 2 * u); return xa * Math.sin(Math.PI * u) ** 1.2 * cs(Math.PI * (0.25 + 2 * e)); };
  return { tx: gonMoc(f(Math.cos), dur, 0.012, [t0, t1]), ty: gonMoc(f(Math.sin), dur, 0.012, [t0, t1]) };
};
// Nút phát: nét và hai bản tô.
const NUT = (x) => `M15.536 11.4265 10.668 8.5865C10.224 8.3333 ${x} 8.6531 ${x} 9.1599V14.8399C${x} 15.3599 10.224 15.6799 10.668 15.4133L15.536 12.5733C15.9773 12.3199 15.9773 11.68 15.536 11.4265Z`;
/** Bốn style: vòng và nút phát ("phat"). mui, duoi, canh như cungNganh; yen: ngạnh và cung lúc nghỉ bản viền; to, phatTo: [fill, fill-duo]. */
export const vePhat = ({ duoi, mui, canh, yen, to, phatTo }) => {
  const dong = (c) => cungNganh("ca", duoi, mui, canh, c);
  return {
    outline: net("yen", yen) + dong(1) + net("phat", NUT("9.6654"), 2),
    "outline-duo": mang("phat", NUT("9.6653"), 2, 'opacity=".3"') + net("phat", NUT("9.6653")) + net("yen", yen) + dong(1),
    fill: mang("phat", phatTo[0], 2) + mang("yen", to[0]) + dong(1),
    "fill-duo": mang("phat", phatTo[1]) + mo(0.4, mang("yen", to[1], 2), dong(2)),
  };
};
// ===== play-rotate-clockwise =====
export const MUI = 157.715;
const TO = "M12 22.6667C8.6283 22.6667 5.5404 21.1035 3.5547 18.5248L3.3177 19.8439C3.2201 20.3881 2.6999 20.7463 2.1563 20.6512 1.6127 20.5529 1.2513 20.0333 1.3489 19.4897L2.0689 15.4897C2.1477 15.0523 2.5057 14.7196 2.9479 14.6727 3.3905 14.6239 3.8092 14.8759 3.9784 15.2873 5.3189 18.5556 8.4673 20.6668 11.9999 20.6668 16.7785 20.6668 20.6665 16.7788 20.6665 12.0002 20.6665 7.2215 16.7785 3.3335 11.9999 3.3335 7.2713 3.3335 3.466 7.0339 3.3364 11.7585 3.3221 12.3106 2.8579 12.7754 2.3097 12.7305 1.7576 12.7155 1.3221 12.2559 1.3377 11.7039 1.4965 5.8889 6.1801 1.3335 11.9999 1.3335 17.8813 1.3335 22.6665 6.1187 22.6665 12.0002 22.6665 17.8816 17.8815 22.6667 12 22.6667Z";
const DUR = 1150;
export default {
  y: "Đĩa than: vòng được hích một cái rồi quay vù hai vòng liền, nút phát nằm trên mặt đĩa bị cuốn nghiêng và đảo theo một vòng nhỏ, vòng phanh lại thì nút trượt về giữa, quá đà ngóc lên một chút rồi đứng thẳng",
  spec: spec(DUR, {
    ...vongNganh(DUR, {
      vong: { r: quay(DUR, [[0, 100, 0, -10, 50, 50], [100, 833.333, -10, 723, 83, 83], [833.333, 950, 723, 720, 50, 50]]), s: "100S .95, 766.667L .95, 933.333S 1" },
      cung: { ca: { mui: MUI, rut: "100S .1, 616.667L .1, 833.333S 0" } }, nganh: "100S .3, 766.667L .3, 933.333S 0",
    }),
    phat: { o: "12 12", r: "100S -6, 133.333L -6, 350S 17, 600L 17, 816.667S -11, 950S 4, 1066.667S 0", ...daoNut(DUR, 183.333, 783.333, 1.9) },
  }, { tron: true }),
  ve: vePhat({
    duoi: 181.594, mui: MUI + 360, canh: [2.3333, 19.6667], yen: "M2.3333 19.6667 3.0533 15.6667C4.4973 19.1867 7.9587 21.6667 12 21.6667 17.3387 21.6667 21.6667 17.3333 21.6667 12 21.6667 6.6667 17.3387 2.3333 12 2.3333 6.7513 2.3333 2.4795 6.5218 2.3371 11.7311", to: [TO, TO],
    phatTo: ["M10.3322 16.5067C10.6228 16.5067 10.9135 16.4264 11.1722 16.2799L16.0388 13.4399C16.5575 13.1466 16.8668 12.6 16.8668 12 16.8668 11.4 16.5588 10.8667 16.0401 10.56L11.1722 7.72C10.6588 7.4266 10.0188 7.4134 9.5028 7.72 8.9868 8.0134 8.6668 8.5733 8.6668 9.16V14.84C8.6668 15.44 8.9868 15.9865 9.5028 16.2799 9.7588 16.4265 10.0455 16.5067 10.3322 16.5067Z", "M10.332 16.5067C10.6227 16.5067 10.9133 16.4264 11.172 16.2799L16.0387 13.4399C16.5573 13.1466 16.8667 12.6 16.8667 12 16.8667 11.4 16.5587 10.8667 16.04 10.56L11.172 7.72C10.6587 7.4266 10.0187 7.4134 9.5027 7.72 8.9867 8.0134 8.6667 8.56 8.6667 9.16V14.84C8.6667 15.44 8.9867 15.9865 9.5027 16.2799 9.7587 16.4265 10.0453 16.5067 10.332 16.5067Z"],
  }),
};
