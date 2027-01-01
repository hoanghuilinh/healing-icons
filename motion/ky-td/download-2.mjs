import { nuot, veNuot, HOP } from "../ky/download-2.mjs";
const H = { ...HOP, khuc: 6, vach: 7 }; // phồng mạnh nên chia nhiều khúc hơn
export default {
  y: "Hai mép hộp há toang, mũi tên nhảy vọt lên khỏi miệng hộp rồi lao tọt cả đuôi vào trong, hai mép ngậm kín, bụng hộp phồng căng tròn nuốt ực một cái, rồi miệng ợ bật ra hất mũi tên nhô cao trước khi về chỗ",
  spec: nuot(1040, {
    ha: "190S 40, 325L 40, 440S -10, 560L -10, 665S 32, 840G -3, 950G 0", khep: "335L 0, 440S 4.25, 560L 4.25, 640G 0",
    phinh: "190S -.9, 335L -.9, 470S 2.1, 560L 2, 715G -.7, 880G 0", vong: "315L 0, 450S 2, 560L 1.8, 715G -.5, 880G 0", nhay: "190S -.4, 350L -.4, 455O .9, 560L .9, 710G -.8, 880G 0",
  }, {
    mui: "190S -5.4, 230L -5.4, 355F .6, 470O 3, 560L 3, 715G -2.4, 890G 0", duoi: "190S -5.9, 235L -5.9, 365F 3.8, 475O 6, 565L 6, 720G -2.6, 900G 0", cup: "230L 0, 330S 12, 445O -7, 560L -7, 710G 0",
  }, H),
  ve: veNuot(H),
};
