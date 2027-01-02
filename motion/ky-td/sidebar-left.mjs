import { canhCua } from "../ky/sidebar-left.mjs";
export default {
  y: "Cánh cửa bản lề: khoang trái là cánh cửa gắn vào vách, hơi thụt vào rồi mở toang về phía người xem, mép ngoài chạy sát vào vách và vươn cao hơn hẳn hộp, dừng một nhịp, rồi sập mạnh khép lại làm cả hộp văng sang trái",
  ...canhCua(1000, {
    mo: "125S -16, 155L -16, 375G 64, 485L 64, 620F -14, 760S 8, 880S 0", xa: 17.5,
    ca: { tx: "155L 0, 375S 1.3, 490L 1.3, 620F 0, 690O -4.6, 710L -4.6, 840S .7, 950S 0" },
  }),
};
