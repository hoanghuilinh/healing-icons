import { H, datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Nhảy nện sàn: tấm nặng ở đáy lún xuống, bật cao tới gần hàng chấm trên cùng, húc hai cột chấm bắn vọt ra khỏi nóc, rồi rơi sầm xuyên quá đáy, bẹp dí, chấm hai bên rơi theo nẩy lóc cóc, tấm phồng lại và nằm yên",
  ...datO(1060, H, {
    loXo: { thang: true, sai: 0.07 },
    o: { o: "12 21.3333", ty: `150S .9, 190L .9, 385S -8.7, 415L -8.7, ${roi(415, -8.7, 605, 5.8)}, 655L 5.8, 840S -.8, 990S 0`, r: "190L 0, 340S -4, 415L -3, 605S 0" },
    dang: { t: "150S 1.2, 190L 1.2, 243S 0, 600L 0, 640O 1.5, 675L 1.5, 830S 0", l: "600L 0, 640O -1, 675L -1, 830S 0", r: "600L 0, 640O -1, 675L -1, 830S 0", k: "235L 0, 300S -.9, 405S 0, 520S .9, 605L 0" },
    nac: 0.5,
  }),
};
