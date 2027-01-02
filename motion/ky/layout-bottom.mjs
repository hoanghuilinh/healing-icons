import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ===== Dùng chung: hộp có vạch rời bên trong (layout-bottom, -left, -right, -top, -move-to-*) =====
// Bộ phận: "hop" là cả hộp; vạch là bộ phận tự đặt tên, khai `up: "hop"` để đi theo hộp, mốc của vạch tính theo hộp.
// Hộp còn nằm trong khung khi nghiêng r độ quanh tâm nếu tâm dời ngang không quá 8,33 - 7cos r - 5,67sin r, dời dọc không quá 8,33 - 5,67cos r - 7sin r (r 14 độ: 0,17 và 1,14).
export const HOP = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
export const HOPT = "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V17.6667C1.3333 19.6893 2.9773 21.3333 5 21.3333H19C21.0227 21.3333 22.6667 19.6893 22.6667 17.6667V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z";
/** vach(v): vẽ mọi nét bên trong bằng v(tên bộ phận, đường d, thuộc tính thêm); ở Fill các nét đó tự thành khe khoét. */
export const veHopVach = (vach) => {
  const v = (c) => vach((p, d, them = "") => net(p, d, c, them));
  return {
    outline: net("hop", HOP) + v(2),
    "outline-duo": mo(0.3, mang("hop", HOP, 2)) + net("hop", HOP) + v(1),
    fill: khoet(vach((p, d, them = "") => netDen(p, d, 2, them)), mang("hop", HOPT)),
    "fill-duo": mo(0.4, mang("hop", HOPT, 2)) + v(1),
  };
};
// ===== layout-bottom: que nằm trong hộp =====
const Q = "M6.3333 16.3333H17.6667";
export default {
  y: "Que trong hộp: hộp chao nhẹ sang trái rồi nghiêng hẳn sang phải, que trượt dồn cộc vào góc phải, đà hất đầu trái que chổng lên, hộp lắc trả thì que đổ xuống nằm ngay lại",
  spec: spec(920, {
    hop: { o: "12 12", r: "140S -4.5, 310G 13.5, 345O 14.5, 375L 14.5, 560S -4, 700S 1.2, 820S 0", ty: "330L 0, 370O .7, 540S 0" },
    que: { o: "17.6667 16.3333", up: "hop", tx: "150S -1, 190L -1, 325F 1.35, 430L 1.35, 590S -.5, 730S 0", ty: "190L 0, 325F 1.3, 430L 1.3, 590S .9, 625O 1, 740S 0", r: "318L 0, 455O 27, 480L 27, 592F -1, 690S 0" },
  }),
  ve: veHopVach((v) => v("que", Q)),
};
