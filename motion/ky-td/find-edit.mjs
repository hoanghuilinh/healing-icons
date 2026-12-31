import { spec } from "./_td.mjs";
import goc from "../ky/find-edit.mjs";
const NHIP = { tx: "135O 1.2, 320S -2, 490S 0, 640S 0", ty: "135O 1.2, 380S -5, 640S .5, 780G 0", r: "135O -1.5, 320S 7, 480S 16, 640S -1.5, 780G 0", s: "135O .86, 330S 1.02, 600L 1.02, 700O 1.18, 870G 1" };
export default {
  y: "Trang giấy ngả ra lấy đà, kính lúp lượn một vòng rộng khắp trang để tìm, trang chao mạnh theo hướng kính, kính dừng phắt đúng chỗ cần sửa, phóng to soi vào làm trang giấy nhổm lên rồi đặt xuống",
  spec: spec(1000, {
    giay: { o: "12 22.6667", r: "135O 5, 370S -11, 640S 5, 790G -1.2, 930G 0", ty: "135O .6, 370S -1.6, 620S 0, 700O -1.2, 850G 0", tx: "135O .5, 370S -.6, 640S .4, 790G 0" },
    kinh: { o: "12 13.3333", up: "giay", ...NHIP },
    can: { o: "12 13.3333", up: "giay", ...NHIP, d: "135O .08, 275S .26, 490L .26, 635S .13, 700O .2, 870G 0" },
  }),
  ve: goc.ve,
};
