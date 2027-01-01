import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { quay } from "./play-rotate-clockwise.mjs";
import { canhRay, k60, khucRay, veKhuc, VONG } from "./repeat-2.mjs";
const GOC = [14.761, 26.283, 43.138, 54.66];
/**
 * Số 1 nhảy dây. s: quãng dây chạy; vong: { o, sx, sy, tx, ty, r } của vòng dây; mot: { ty, sx, sy, s, r } của số 1 (gốc ở chân);
 * cup: hai cánh mũi khép lại mấy độ; chui: khép thêm mấy độ lúc mũi đi ngay dưới chân số 1, rong: nửa quãng khép dần ấy; goc: khép thêm lúc mũi qua giữa bốn góc.
 */
export const nhayDay = (dur, { s, vong, mot, cup, chui = 0, rong = 13, goc = 0, em, tre = 17, root }) => {
  const S = doc("tx", s, dur), C = doc("tx", cup, dur), nut = nutCua(s, cup), M = (t) => 36.0337 + S(t), up = "vong";
  const buou = (t, s0, rong) => { const u = ((((M(t) - s0) % VONG) + VONG * 1.5) % VONG) - VONG / 2; return Math.abs(u) < rong ? Math.cos((u / rong / 2) * Math.PI) ** 2 : 0; };
  // Chỗ khép thêm: dưới chân số 1, và bốn góc, nơi cánh chĩa ra ngoài nhiều nhất.
  const gap = (t) => C(t) + chui * buou(t, 7.5, rong) + goc * GOC.reduce((c, g) => c + buou(t, g, 9), 0);
  return {
    ...(root ? { root } : {}), yen: yenNghi(dur), vong, nen: vong, mot: { o: "12.3333 10.6667", ...mot },
    ...khucRay(dur, "a", (t) => 10.6666 + S(t), M, nut, up), ...khucRay(dur, "b", (t) => -16.7111 + S(t), (t) => 0.3446 + S(t), nut, up),
    ca: canhRay(dur, M, 1, { gap, nut, up, em, tre }), cb: canhRay(dur, M, -1, { gap, nut, up, em, tre }),
  };
};
const M1 = "M12.3333 9.6667V2.3333C12.3333 2.3333 11.4933 3.8133 9.7107 4.1467", NGANH = "M14 15 10.6773 18.32 14 21.6533", KA = "M16.3333 5.6667H18.3333C19.8067 5.6667 21 6.8533 21 8.3333V15.6667C21 17.1467 19.8067 18.3333 18.3333 18.3333H10.6773", KB = "M6.6667 18.3333H5.6667C4.1933 18.3333 3 17.1467 3 15.6667V8.3333C3 6.8533 4.1933 5.6667 5.6667 5.6667H6.0113";
const T1 = "M11.3333 4.6093V9.6666C11.3333 10.2187 11.7812 10.6666 12.3333 10.6666 12.8854 10.6666 13.3333 10.2187 13.3333 9.6666V2.3333C13.3333 1.8827 13.0293 1.4921 12.595 1.373 12.1621 1.2526 11.6973 1.444 11.4681 1.832 11.4414 1.8762 10.8086 2.9237 9.5273 3.1633 8.9844 3.2649 8.6262 3.7871 8.7278 4.33 8.8294 4.8729 9.3522 5.2328 9.8945 5.1293 10.4453 5.0265 10.9238 4.8372 11.3333 4.6093Z";
const TA = "M18.3333 4.6667H16.3333C15.7812 4.6667 15.3333 5.1145 15.3333 5.6667 15.3333 6.2188 15.7812 6.6667 16.3333 6.6667H18.3333C19.2527 6.6667 20 7.414 20 8.3333V15.6667C20 16.586 19.2527 17.3333 18.3333 17.3333H13.0798L14.7071 15.7077C15.0977 15.3171 15.0977 14.6836 14.7077 14.2931 14.3171 13.9024 13.6836 13.9032 13.2931 14.2925L9.9702 17.6127C9.5802 18.0033 9.5795 18.6356 9.9688 19.0263L13.2918 22.3596C13.4871 22.5556 13.7436 22.6539 14 22.6539 14.2552 22.6539 14.5111 22.5567 14.7057 22.362 15.0971 21.972 15.0983 21.3387 14.7084 20.9481L13.0991 19.3335H18.3335C20.3549 19.3335 22.0001 17.6889 22.0001 15.6668V8.3335C22.0001 6.3114 20.3548 4.6667 18.3333 4.6667Z";
const TB = "M6.6667 17.3333H5.6667C4.7473 17.3333 4 16.586 4 15.6667V8.3333C4 7.414 4.7473 6.6667 5.6667 6.6667H6.0111C6.5632 6.6667 7.0111 6.2188 7.0111 5.6667 7.0111 5.1145 6.5632 4.6667 6.0111 4.6667H5.6667C3.6445 4.6667 2 6.3112 2 8.3333V15.6667C2 17.6888 3.6445 19.3333 5.6667 19.3333H6.6667C7.2188 19.3333 7.6667 18.8855 7.6667 18.3333 7.6667 17.7812 7.2188 17.3333 6.6667 17.3333Z";
const day = (c) => veKhuc("a", c) + veKhuc("b", c) + net("ca", "M10.6773 18.3333 14 15", c, AN) + net("cb", "M10.6773 18.3333 14 21.6533", c, AN), vien = net("yen", NGANH) + net("yen", KA) + net("yen", KB) + day(1);
const DUR = 1050, V = +VONG.toFixed(3), op = "12 12";
export default {
  y: "Số 1 nhảy dây: nhún xuống rồi bật lên đạp khung lún bẹp, hai khúc dây chạy vù một vòng, mũi cụp cánh chui qua dưới chân nó, khe hở vừa quay về thì số 1 rơi xuống đóng chốt vào khe, khung nẩy nhẹ",
  spec: spec(DUR, nhayDay(DUR, {
    s: quay(DUR, [[0, 100, 0, -1.1, 50, 50], [100, 650, -1.1, V + 0.6, 100, 100], [666.667, 833.333, V + 0.6, V, 66, 66]]),
    vong: { o: op, sy: k60("6S 1, 12O .8, 35L .8, 40S 1.04, 43S .97, 52S 1"), sx: k60("6S 1, 11S .87, 35L .87, 41S 1"), ty: k60("6S 0, 12O 3.35, 35L 3.35, 40S -.4, 43S .7, 52S 0") },
    mot: { ty: k60("6S .8, 11O -2.6, 36L -2.6, 40F .5, 44S .5, 52S 0"), sy: k60("6S .82, 11O .85, 36L .85, 39F .9, 41S .84, 46S 1.04, 54S 1"), sx: k60("6S 1.1, 11O .85, 36L .85, 39F .9, 41S 1.03, 46S .98, 54S 1") },
    cup: k60("6S 0, 11S 17, 34L 17, 41S -6, 50S 0"), chui: 19, rong: 20, goc: 3, em: 42, tre: 27,
  }), { tron: true }),
  ve: {
    outline: net("mot", M1, 2) + vien, "outline-duo": mang("nen", "M3 8C3 6.5333 4.1939 5.3333 5.6667 5.3333H18.3333C19.8061 5.3333 21 6.5333 21 8V16C21 17.4667 19.8061 18.6667 18.3333 18.6667H5.6667C4.1939 18.6667 3 17.4667 3 16V8Z", 2, 'opacity=".3"') + net("mot", M1) + vien,
    fill: mang("mot", T1, 2) + mang("yen", TA) + mang("yen", TB) + day(1), "fill-duo": mang("mot", T1) + mo(0.4, mang("yen", TA, 2), mang("yen", TB, 2), day(2)),
  },
};
