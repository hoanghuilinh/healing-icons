import { giatVach } from "../ky/sidebar-left-2-show.mjs";
export default {
  y: "Kéo toang thanh bên: mũi tên thò đuôi ra sau móc vào giữa vạch, giật mạnh sang phải, giữa vạch bị lôi đi trước làm vạch cong như cánh cung, hai đầu vạch bật theo sau, khoang trái mở rộng, đà kéo lôi cả hộp chồm sang phải, rồi đuôi buông ra, vạch trượt về, hộp ngả lại rồi đứng yên",
  ...giatVach(1040, {
    mui: "175S -.8, 205L -.8, 360G 1, 420O 1.1, 575L 1.1, 765S -.35, 900S 0",
    duoi: "175S -3.0833, 575L 1.2167, 780S -.3, 910S 0", moc: [175, 575],
    cup: "205L 0, 320S -5, 425S 4, 575S 0",
    dau: "215L 0, 305S .9, 410S 4.65, 470S 4.3, 575L 4.3, 795G -.5, 910S .14, 990S 0",
    cong: "205L 0, 280S 1.65, 318S 1.7, 420S -.6, 480S 0, 585L 0, 650S -1, 770S .5, 880S 0",
    tam: "12 20.3333", ca: { tx: "215L 0, 320S -.4, 500S 3.6, 585L 3.6, 810S -.7, 950S 0", r: "330L 0, 500S 3, 585L 3, 800S -1, 950S 0" },
  }),
};
