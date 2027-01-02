import { phongBi } from "../ky/slider.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Bập bênh phóng bi: hai núm lùi lấy đà rồi trượt qua mặt nhau sang đầu kia của thanh, núm trên rơi khỏi thanh xuống đầu trái thanh dưới, thanh dưới bập sâu hất núm bên phải bay vọt qua thanh trên lên không, núm rơi trở lại làm thanh trên lún xuống, hai núm đổi tầng cho nhau rồi yên",
  ...gon(phongBi(1040, {
    sang: [140, 310], khe: ["312L 1, 350S .78, 410L .78, 445S 1", "450L 1, 490S .78, 790L .78, 860S 1"],
    a: { tx: "125S 1.6, 140L 1.6, 310S -10", ty: "135S -.45, 312L -.45, 345L .12, 378L 1.83, 412L 4.68, 445L 8.6667, 520O 10.9, 705S 8.1667, 830S 8.8667, 960S 8.6667" },
    b: { tx: "125S -1.6, 140L -1.6, 320S 10", ty: "135S .45, 445L .45, 481F -1.6, 528L -7.5, 576L -11.73, 623L -14.26, 670L -15.1, 704L -14.7, 738L -13.49, 771L -11.48, 805L -8.6667, 855O -7.5667, 965S -8.6667" },
    tren: { ty: "135S -.45, 312L -.45, 420S 0, 800L 0, 855O 1, 965S 0", r: "800L 0, 855O 5, 965S 0" }, duoi: { ty: "135S .45, 335L .45, 445S .2, 520O .6, 690S 0", r: "445L 0, 520O -21, 705S 6, 830S -2, 950S 0" },
    ca: { ty: "445L 0, 520O 1, 690S -.4, 800S 0, 860O .8, 980S 0" },
  })),
};
