import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { to } from "./clone.mjs";
// "vach" là cạnh trong của tờ trước ở hai bản viền, "m" là bóng của tờ trước ở các mảng tô: cạnh trong chạy theo nó lên góc trên trái. Bóng chỉ hiện trong lòng tờ sau, nên khi bóng trùng tờ sau
// thì tờ trước đã nuốt trọn tờ sau, hai tờ thành một khối có hai khấc; bóng quay về thì vách mọc lại, khối tách đôi.
const S = to("sau", 3, 3), T = to("truoc", 7.6667, 7.6667), M = to("m", 7.6667, 7.6667, 20), VACH = net("vach", "M16 21H10.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V10.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V16");
const trong = (l, e, html, id) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${l.den(e).replaceAll("#000", "#fff")}</mask><g data-lop="" mask="url(#ID${id})">${html}</g>`;
/** Hai tờ nhập làm một rồi tách. tren: phần vẽ trên cùng theo style; lo: lỗ khoét trong mảng Fill. */
export const nhap = (tren, lo) => {
  const vien = (c) => khoet(T.den(-0.9), S.net(c), "s") + khoet(S.den(-0.6), T.net(1), "t") + trong(S, 1, khoet(T.den(-1.05), VACH, "v"), "m");
  return {
    outline: vien(2) + tren(2),
    "outline-duo": mo(0.3, T.to(0, 2), trong(S, 0, M.to(0, 2), "n")) + vien(1) + tren(1),
    fill: khoet(M.den(3), S.to(1, 2), "s") + khoet(lo, T.to(1, 1) + trong(S, 1, M.to(0.85, 1), "m"), "l"),
    "fill-duo": mo(0.4, T.to(1, 2), trong(S, 1, M.to(0.9, 2), "n")) + khoet(M.den(1) + T.den(1), S.to(1, 1), "s") + tren(1),
  };
};
const CONG = "M14.3333 11.3333V17.3333M17.3333 14.3333H11.3333";
const truoc = "110O -.5, 290G .3, 385L .3, 535O 1.7, 560L 1.7, 660G .3, 740O -.2, 900G 0", sau = "110O .5, 290G -.3, 385L -.3, 535O -1.7, 560L -1.7, 740G .2, 900G 0";
const bong = "110O -.5, 290G -5, 385L -5, 535O -6.4, 560L -6.4, 660F .3, 740O -.2, 900G 0", vach = "110O -.5, 290G -4.9667, 385L -4.9667, 535O -6.3667, 560L -6.3667, 660F .3, 740O -.2, 900G 0";
export default {
  y: "Phân bào: cạnh trong của tờ trước chạy lên nuốt trọn tờ sau thành một khối, dấu cộng trôi vào giữa khối như nhân tế bào, khối căng dài theo đường chéo rồi thắt lại, vách mọc về chỗ cũ và tờ sau đứt ra",
  spec: spec(950, {
    truoc: { o: "14.3333 14.3333", tx: truoc, ty: truoc }, sau: { o: "9.6667 9.6667", tx: sau, ty: sau }, m: { o: "14.3333 14.3333", tx: bong, ty: bong }, vach: { o: "14.3333 14.3333", tx: vach, ty: vach },
    cong: { o: "14.3333 14.3333", tx: "110O -.5, 300G -2.3333, 325L -2.3333, 445G 1.3, 535O 1.7, 560L 1.7, 660G .3, 740O -.2, 900G 0", ty: "110O -.5, 300G -2.3333, 325L -2.3333, 445G 1.3, 535O 1.7, 560L 1.7, 660G .3, 740O -.2, 900G 0" },
  }, { tron: true }),
  ve: nhap((c) => net("cong", CONG, c), `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`),
};
