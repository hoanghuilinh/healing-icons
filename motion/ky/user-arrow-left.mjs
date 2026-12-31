import { spec, net, mang, khoet, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const DAU = "M12 9.6667C14.0251 9.6667 15.6667 8.025 15.6667 6 15.6667 3.975 14.0251 2.3333 12 2.3333 9.975 2.3333 8.3333 3.975 8.3333 6 8.3333 8.025 9.975 9.6667 12 9.6667Z", DAUT = "M12 10.0007C14.3936 10.0007 16.3333 8.0606 16.3333 5.6673 16.3333 3.2741 14.3936 1.334 12 1.334 9.6064 1.334 7.6667 3.2741 7.6667 5.6673 7.6667 8.0606 9.6064 10.0007 12 10.0007Z";
const VAI = "M13.7884 13.2226C13.2101 13.0928 12.6183 13.0007 12 13.0007 8.5987 13.0007 5.6813 15.0407 4.388 17.9607 3.9013 19.0607 4.504 20.3259 5.6507 20.6872 7.284 21.2019 9.4452 21.666 12 21.666 12.8932 21.666 13.7163 21.5935 14.5056 21.4957";
const VAIT = "M13.5452 14.8787C12.3737 16.0503 12.3737 17.9497 13.5452 19.1213L16.6047 22.1808C15.2645 22.4665 13.7171 22.6667 11.9999 22.6667 9.3237 22.6667 7.06 22.1805 5.35 21.6417 3.6589 21.1089 2.7354 19.2248 3.4735 17.5565 4.9207 14.2876 8.1888 12 11.9999 12 13.3047 12 14.5457 12.2681 15.672 12.752L13.5452 14.8787Z";
/** Người có mũi tên bên phải: vai (nét, tô), các nét mũi tên [bộ phận, d]. Bản tô: chỗ khuyết của vai khoét sâu thêm theo mũi tên. */
export const nguoiTen = (vai, vaiT, ten) => {
  const T = (c) => ten.map(([p, d, them = ""]) => net(p, d, c, them)).join(""), HO = ten.map(([p, d, them = ""]) => netDen(p, d, 4.4, them)).join("");
  return {
    outline: net("vai", vai) + net("dau", DAU) + T(2),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + net("vai", vai) + net("dau", DAU) + T(1),
    fill: khoet(HO, mang("vai", vaiT)) + mang("dau", DAUT) + T(2),
    "fill-duo": khoet(HO, mang("vai", vaiT, 2, 'opacity=".4"')) + mang("dau", DAUT, 2, 'opacity=".4"') + T(1),
  };
};
export const DUR = 880;
/** Mũi tên nén như lò xo (can: chỗ đuôi tên, nen: phần thân tên bị nén) rồi lao sang trái húc vào vai; nguoi, dau là mốc của người. */
export const huc = ({ can, nen, nguoi, dau }) => {
  const C = track("tx", can, DUR), N = track("d", nen, DUR);
  return spec(DUR, {
    can: { o: "12 12", tx: can, d: nen },
    mui: khung(DUR, "12 12", undefined, (t) => ({ tx: tai(C, t) + 6.6667 * tai(N, t) }), [C, N].flat().map((m) => m[0])),
    nguoi: { o: "12 22.6667", ...nguoi }, vai: { o: "12 22.6667", up: "nguoi" }, dau: { o: "12 6", up: "nguoi", ...dau },
  }, { tron: true });
};
export default {
  y: "Mũi tên nén lại như lò xo rồi lao vút sang trái húc vào vai, người trượt lùi cả chân và ngả đi, đầu giật lại rồi văng theo sau, người bật về đẩy mũi tên ra",
  spec: huc({
    can: "140O .5, 180L .5, 280F -1.5, 390O -4, 430L -4, 630G .35, 780G 0", nen: "140O .27, 180L .27, 265F 0",
    nguoi: { tx: "270L 0, 380O -2.5, 430L -2.5, 640G .35, 800G 0", r: "270L 0, 380O -10, 430L -10, 640G 3, 800G 0" },
    dau: { tx: "270L 0, 320O 1.1, 430G -1.1, 465L -1.1, 665G .5, 820G 0", ty: "270L 0, 320O .1, 430G .3, 465L .3, 665G 0" },
  }),
  ve: nguoiTen(VAI, VAIT, [["can", "M22.3333 17H15.6667"], ["mui", "M19 13.6667L15.6667 17L19 20.3333"]]),
};
