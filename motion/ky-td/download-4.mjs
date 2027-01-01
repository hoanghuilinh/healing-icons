import { vong, veKhay, HOP } from "../ky/download-4.mjs";
const H = { ...HOP, khuc: 9 }; // võng sâu nên chia nhiều khúc hơn
export default {
  y: "Mũi tên nhảy vọt lên cao rồi thả mình rơi tõm vào khay, đáy khay võng trĩu như chiếc võng, cả hai đu bổng sang phải rồi sang trái, mũi tên nghiêng trễ theo, nhịp đu nhỏ dần và đáy khay căng lại nâng mũi tên lên",
  spec: vong(1140, { vong: "330L 0, 465S 3.2, 720L 2.4, 980S 0", du: "352L 0, 520S -16, 710S 13, 890S -5, 1060S 0" }, {
    mui: "190S -5.6, 230L -5.6, 360F 2.5, 490O 5.1, 700L 4.4, 980S 0", duoi: "190S -5.3, 235L -5.3, 370F 1.9, 495O 4.2, 700L 3.6, 990S 0", nghieng: "360L 0, 490S 6, 630S -7, 810S 6, 960S -2, 1080S 0", cup: "230L 0, 330S 9, 450O -5, 700L -5, 860S 0",
  }, H),
  ve: veKhay(H),
};
