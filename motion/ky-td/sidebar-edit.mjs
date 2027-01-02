import { keoLe } from "../ky/sidebar-edit.mjs";
export default {
  y: "Kéo rộng thanh bên: bút ghé ngòi sang trái móc vào lề, kéo cả vách sang phải cho khoang trái rộng hẳn ra, hộp bị lôi trượt theo, rồi nhả ra, vách bật về quá một chút, hộp văng trả sang trái, bút về chỗ",
  ...keoLe(1020, {
    le: "225L 0, 450G 4, 525L 4, 655G -.45, 775S .1, 880S 0",
    but: { tx: "195S -4.07, 225L -4.07, 450G -.07, 525L -.07, 690S .3, 860S 0", ty: "165S -4, 225L -4, 450G -2.3, 525L -2.3, 720S .2, 870S 0", r: "195S 5, 225L 5, 450G 10, 525L 10, 730S -3, 890S 0" },
    ca: { tx: "225L 0, 470S 2.8, 530L 2.8, 690S -2.2, 830S .6, 950S 0", r: "225L 0, 470S 2.5, 530L 2.5, 690S -2, 840S .4, 950S 0" },
  }),
};
