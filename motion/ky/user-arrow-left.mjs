import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const DAU = "M12 9.6667C14.0251 9.6667 15.6667 8.025 15.6667 6 15.6667 3.975 14.0251 2.3333 12 2.3333 9.975 2.3333 8.3333 3.975 8.3333 6 8.3333 8.025 9.975 9.6667 12 9.6667Z", DAUT = "M12 10.0007C14.3936 10.0007 16.3333 8.0606 16.3333 5.6673 16.3333 3.2741 14.3936 1.334 12 1.334 9.6064 1.334 7.6667 3.2741 7.6667 5.6673 7.6667 8.0606 9.6064 10.0007 12 10.0007Z";
const VAI = "M13.7884 13.2226C13.2101 13.0928 12.6183 13.0007 12 13.0007 8.5987 13.0007 5.6813 15.0407 4.388 17.9607 3.9013 19.0607 4.504 20.3259 5.6507 20.6872 7.284 21.2019 9.4452 21.666 12 21.666 12.8932 21.666 13.7163 21.5935 14.5056 21.4957";
const VAIT = "M3.4736 17.5565C4.9208 14.2876 8.1889 12 12 12C15.6845 12 18.8616 14.1383 20.3763 17.2343C20.4752 17.4365 20.5719 17.6435 20.6396 17.8525C21.1532 19.4407 20.2415 21.1403 18.6499 21.6417C16.94 22.1805 14.6763 22.6667 12 22.6667C9.3238 22.6667 7.06 22.1805 5.3501 21.6417C3.659 21.1089 2.7355 19.2248 3.4736 17.5565Z";
// Chỗ khuyết ở vai bản tô: một hình liền kéo dài quá mép vai, trượt theo mũi tên nên viền luôn trơn.
const LO = "M36-7.5761L13.5452 14.8787C12.3737 16.0503 12.3737 17.9497 13.5452 19.1213L36 41.5761Z";
/** Mốc của chỗ khuyết: ten là quãng dịch ngang của đầu gần vai của mũi tên, g là [x, y] của đầu ấy; đổi sang hệ toạ độ của người rồi lùi sâu vào vai khi mũi tên lấn quá 0,9. */
export const khuyet = (dur, ten, nguoi, [gx, gy], du = 0.9) => {
  const T = track("tx", ten, dur), X = track("tx", nguoi.tx, dur), Q = track("r", nguoi.r, dur);
  return khung(dur, "12 12", "nguoi", (t) => {
    const a = (tai(Q, t) * Math.PI) / 180, x = gx + tai(T, t) - 12 - tai(X, t), y = gy - 22.6667;
    return { tx: Math.min(0, 12 + x * Math.cos(a) + y * Math.sin(a) - gx + du), ty: 0.75 * (22.6667 + y * Math.cos(a) - x * Math.sin(a) - gy) };
  });
};
/** Người có mũi tên bên phải: vai nét, hình chỗ khuyết của bản tô, các nét mũi tên [bộ phận, d]. */
export const nguoiTen = (vai, lo, ten) => {
  const T = (c) => ten.map(([p, d, them = ""]) => net(p, d, c, them)).join(""), dac = (c, them) => khoet(den("lo", lo), mang("vai", VAIT, c, them));
  return {
    outline: net("vai", vai) + net("dau", DAU) + T(2),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + net("vai", vai) + net("dau", DAU) + T(1),
    fill: dac(1) + mang("dau", DAUT) + T(2),
    "fill-duo": dac(2, 'opacity=".4"') + mang("dau", DAUT, 2, 'opacity=".4"') + T(1),
  };
};
export const DUR = 880;
/** Mũi tên nén như lò xo (can: chỗ đuôi tên, nen: phần thân tên bị nén) rồi lao sang trái húc vào vai; nguoi, dau là mốc của người. */
export const huc = ({ can, nen, nguoi, dau }) => {
  const C = track("tx", can, DUR), N = track("d", nen, DUR);
  return spec(DUR, {
    can: { o: "12 12", tx: can, d: nen },
    mui: khung(DUR, "12 12", undefined, (t) => ({ tx: tai(C, t) + 6.6667 * tai(N, t) }), [C, N].flat().map((m) => m[0])),
    lo: khuyet(DUR, can, nguoi, [15.6667, 17]),
    nguoi: { o: "12 22.6667", ...nguoi }, vai: { o: "12 22.6667", up: "nguoi" }, dau: { o: "12 6", up: "nguoi", ...dau },
  }, { tron: true });
};
export default {
  y: "Mũi tên nén lại như lò xo rồi lao vút sang trái húc vào vai, người trượt lùi cả chân và ngả đi, đầu giật lại rồi văng theo sau, người bật về đẩy mũi tên ra",
  spec: huc({
    can: "140O .5, 180L .5, 280F -1.5, 390O -3.9, 430L -3.9, 630G .35, 780G 0", nen: "140O .27, 180L .27, 265F 0",
    nguoi: { tx: "270L 0, 380O -2.5, 430L -2.5, 640G .35, 800G 0", r: "270L 0, 380O -10, 430L -10, 640G 3, 800G 0" },
    dau: { tx: "270L 0, 320O 1.1, 430G -1.1, 465L -1.1, 665G .5, 820G 0", ty: "270L 0, 320O .1, 430G .3, 465L .3, 665G 0" },
  }),
  ve: nguoiTen(VAI, LO, [["can", "M22.3333 17H15.6667"], ["mui", "M19 13.6667L15.6667 17L19 20.3333"]]),
};
