import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { quay } from "./play-rotate-clockwise.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho refresh-anticlockwise, refresh-clockwise (và refresh-3-*-slash lấy hàm cungTu): hai khúc cung có mũi, mỗi khúc là một vật riêng, neo ở đỉnh mũi, đuôi dài ngắn tuỳ ý. =====
const so = (n) => +n.toFixed(2), R = 9.667;
export const tai = (g) => `${so(12 + R * Math.cos((g * Math.PI) / 180))} ${so(12 + R * Math.sin((g * Math.PI) / 180))}`;
/** Cung từ góc a đi thêm l độ (âm là ngược kim), chẻ khúc dưới 10 độ vì Chromium vẽ hụt nét đứt trên cung dài. */
export const cungTu = (a, l) => { const n = Math.ceil(Math.abs(l) / 9.8); return `M${tai(a)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${l > 0 ? 1 : 0} ${tai(a + (l * (i + 1)) / n)}`).join(""); };
/**
 * H: { h: 1 xuôi kim, -1 ngược; mui: [góc mũi a, góc mũi b]; canh: [các đầu cánh của a, của b]; dai: cung lúc nghỉ dài mấy độ; toi: dài nhất khi động }.
 * vong: { r, s, tx, ty } của cả vòng; gian(t): hai đầu của khúc a cùng vươn thêm mấy độ thì khúc b hụt đi chừng ấy, khe giữa hai khúc không đổi; rut: đuôi cả hai khúc ngắn đi mấy độ;
 * lac: đầu mũi vểnh ra ngoài (độ); canh: cánh ngắn đi (0 đến 1); a, b: kênh tx, ty riêng; nen: kênh của đĩa nhạt.
 */
export const haiKhuc = (dur, H, { vong, gian, rut, lac, canh, a, b, nen, root }) => {
  const f = (m, n = 0) => (m ? doc("tx", m, dur) : () => n), g = f(gian), ru = f(rut), q = f(vong.r), nut = nutCua(vong.r, gian, rut), op = hienDong(dur), o = { ...(root ? { root } : {}), yen: yenNghi(dur), nen: gon({ o: "12 12", s: vong.s, tx: vong.tx, ty: vong.ty, ...nen }) };
  [["a", 1, a], ["b", -1, b]].forEach(([k, d, x], i) => {
    o["v" + k] = gon({ o: "12 12", s: vong.s, tx: vong.tx, ty: vong.ty, ...x, r: gonMoc((t) => q(t) + H.h * d * g(t), dur, 0.25, nut, 0, 2) });
    o["c" + k] = gon({ o: "12 12", up: "v" + k, op, d: gonMoc((t) => (1 - (H.dai + 2 * d * g(t) - ru(t)) / H.toi) / 1.01, dur, 0.0025, nut, 0, 4) });
    o["n" + k] = gon({ o: tai(H.mui[i]), up: "v" + k, op, d: canh, r: lac });
  });
  return o;
};
/** Bốn style. mau: màu của [khúc a, khúc b] ở Outline và Fill (khúc màu 2 là khúc nhạt ở Fill Duo); yen: các nét nghỉ [a, b]; to: mảng tô [a, b]. */
export const veHaiKhuc = (H, { mau, yen, to }) => {
  const dong = (i, c) => net("c" + "ab"[i], cungTu(H.mui[i], -H.h * H.toi), c, AN) + H.canh[i].map((e) => net("n" + "ab"[i], `M${tai(H.mui[i])}L${e.join(" ")}`, c, AN)).join("");
  const v = (i, c) => yen[i].map((d) => net("yen", d, c)).join("") + dong(i, c), t = (i, c) => mang("yen", to[i], c) + dong(i, c);
  const fd = [0, 1].map((i) => (mau[i] === 2 ? mo(0.4, t(i, 2)) : t(i, 1)));
  return {
    outline: v(0, mau[0]) + v(1, mau[1]), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + v(0, 1) + v(1, 1),
    fill: t(0, mau[0]) + t(1, mau[1]), "fill-duo": fd.join(""),
  };
};
const DIA = "M12 21.6667C17.3387 21.6667 21.6667 17.3333 21.6667 12 21.6667 6.6667 17.3387 2.3333 12 2.3333 6.6613 2.3333 2.3333 6.6667 2.3333 12 2.3333 17.3333 6.6613 21.6667 12 21.6667Z";
// ===== refresh-3 =====
export const HINH = { h: -1, mui: [202.285, 22.285], canh: [[[2.3333, 4.3333]], [[21.6667, 19.6667]]], dai: 156.125, toi: 160 };
const DUR = 1150;
export default {
  y: "Lồng máy giặt: lắc mạnh qua phải, lắc ngược qua trái cho đồ đảo đều, cả lồng đu theo trên giảm chấn, rồi vắt quay vù ngược kim đồng hồ, ngạnh vểnh ra vì ly tâm, lồng rung nhẹ, hãm lại quá một chút rồi yên",
  spec: spec(DUR, haiKhuc(DUR, HINH, {
    vong: {
      r: quay(DUR, [[0, 133.333, 0, 40, 66, 50], [133.333, 300, 40, -42, 60, 60], [300, 400, -42, -8, 50, 33], [400, 816.667, -8, -368, 180, 50], [833.333, 1000, -368, -360, 66, 66]]),
      s: "116.667S .89, 883.333L .89, 1066.667S 1", tx: "133.333S -.6, 300S 0, 400S .1, 466.667S -.3, 533.333S .35, 600S -.3, 666.667S .15, 733.333S -.1, 816.667S 0",
      ty: "133.333S 0, 300S .8, 400S .2, 500S -.3, 566.667S .3, 633.333S -.2, 700S .05, 816.667S 0",
    },
    rut: "400L 0, 516.667S 12, 700L 12, 833.333S 0", canh: "100S .2, 400L .2, 500S .3, 783.333L .3, 966.667S 0", lac: "400L 0, 516.667S -20, 733.333L -20, 866.667S 8, 1000S 0",
  }), { tron: true }),
  ve: veHaiKhuc(HINH, {
    mau: [1, 2],
    yen: [["m2.333 4.333.72 4a9.67 9.67 0 0 1 18.61 3.399"], ["m21.667 19.667-.72-4a9.67 9.67 0 0 1-18.61-3.4"]],
    to: [
      "M12 1.3333C8.6283 1.3333 5.5404 2.8966 3.5547 5.4753L3.3177 4.1561C3.2195 3.6125 2.6985 3.2571 2.1563 3.3488 1.6127 3.4471 1.2513 3.9667 1.3489 4.5103L2.0689 8.5103C2.1477 8.9477 2.5057 9.281 2.9479 9.3273 3.3945 9.3768 3.8105 9.1242 3.9784 8.7127 5.3189 5.4445 8.4673 3.3332 11.9999 3.3332 16.7291 3.3332 20.5344 7.0344 20.6633 11.7589 20.6776 12.3019 21.1223 12.7316 21.662 12.7316 21.6711 12.7316 21.6809 12.7316 21.69 12.731 22.2421 12.716 22.6776 12.2563 22.662 11.7043 22.5037 5.8885 17.8204 1.3333 12 1.3333Z",
      "M21.0521 14.6725C20.6101 14.6269 20.1908 14.8756 20.0216 15.2871 18.6811 18.5553 15.5327 20.6667 12.0001 20.6667 7.2709 20.6667 3.4656 16.9653 3.3366 12.2408 3.3217 11.6887 2.845 11.2278 2.31 11.2688 1.7578 11.2838 1.3224 11.7435 1.338 12.2955 1.4962 18.1112 6.1797 22.6667 12.0001 22.6667 15.3719 22.6667 18.4597 21.1033 20.4455 18.5247L20.6824 19.8439C20.7807 20.3881 21.3075 20.7456 21.8439 20.6512 22.3875 20.5529 22.7488 20.0333 22.6512 19.4897L21.9312 15.4897C21.8524 15.0523 21.4943 14.7188 21.0521 14.6725Z",
    ],
  }),
};
