import goc, { C, KHE, tat, lao, bat } from "../ky/clock-rotate-clockwise-3.mjs";
import { dongHo, muot, em } from "../ky/clock-rotate-clockwise.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060, T = tat(
  [[0, 0], [140, -24, em], [232, 7, lao], [414, 104, muot], [640, 190, bat], [830, 180, muot], [DUR, 180, muot]],
  [[0, 0], [140, -18, em], [232, -16, muot], [414, 126, (u) => deu(u, 0.25)], [640, 188, muot], [830, 180, muot], [DUR, 180, muot]],
  [[0, KHE], [140, 28, em], [232, 15, lao], [296, 32, bat], [414, 30, muot], [640, KHE, muot], [DUR, KHE, muot]],
  [[0, KHE], [140, 19, em], [232, 30, muot], [345, 28, muot], [414, 15, lao], [478, 32, bat], [660, KHE, muot], [DUR, KHE, muot]],
), cn = { cup: "120S 6, 640L 6, 840G 0", gai: "120S .14, 640L .14, 840G 0" };
export default {
  y: "Hai cung tên như hai bàn tay tát kim quay: cú vỗ thứ nhất ở mép phải đập xuống làm cả đồng hồ thụp xuống, tay kia vọt vòng qua đáy vỗ hất lên ở mép trái, đồng hồ nẩy bổng lên, mỗi cú vỗ hất kim phút nửa vòng, rồi đồng hồ rơi về khi kim dừng đúng 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: { ...T.a, ...cn }, b: { ...T.b, ...cn },
    phut: quay([[0, 0], [140, -20, em], [230, -20, em], [440, 172, (u) => deu(u, 0.2)], [650, 370, (u) => deu(u, 0.2)], [820, 360, muot], [DUR, 360, muot]]),
    gio: "140S -12, 320L -12, 400O 14, 520S -2, 560L -2, 650O 14, 840G 0",
    nphut: "120S .2, 640L .2, 840G 0", ngio: "120S .35, 640L .35, 840G 0",
    x: "140S .5, 235L .5, 340O -1, 430S -1, 560O 1.6, 820S 0", y: "140S -.9, 200L -.9, 330O 2.9, 430S 2.5, 580O -3, 610L -3, 780F .6, 850O .8, 980S 0",
  }), { tron: true }),
  ve: goc.ve,
};
