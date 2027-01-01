import goc, { C, anNha, dop, nhai, vut } from "../ky/history-2.mjs";
import { dongHo, muot, em } from "../ky/clock-rotate-clockwise.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1120, VONG = quay([[0, 0], [140, 20, em], [440, -88, dop], [738, -368, vut], [930, -360, muot], [DUR, -360, muot]]);
const x = quay([[0, 0], [150, 1.2, em], [330, -1.6, muot], [620, 1.3, muot], [800, -1.2, muot], [980, 0, muot], [DUR, 0, muot]]), y = quay([[0, 0], [150, -1, em], [370, 1.3, muot], [640, -1.6, muot], [850, 0.5, muot], [1000, 0, muot], [DUR, 0, muot]]);
export default {
  y: "Mũi tên là cái miệng háu ăn: cả đồng hồ rướn lùi lấy đà rồi chồm tới, bốn chấm thời gian nhảy vọt ra ngoài trốn mà vẫn bị nuốt lần lượt, đồng hồ no bụng vòng qua đỉnh, tới chỗ thì đuôi phun từng chấm văng ra xa rồi chấm rơi về, kim phút quay lùi theo",
  spec: spec(DUR, { ...dongHo(DUR, C, {
    a: { quay: VONG, duoi: "140S 14, 210L 14, 340S 0", cup: nhai(DUR, 140, 440, 780, 950), gai: "140S .14, 780L .14, 950G 0" },
    phut: quay([[0, 0], [150, 28, em], [170, 28, em], [440, -60, dop], [815, -369, (u) => deu(u, 0.2)], [970, -360, muot], [DUR, -360, muot]]), gio: "150S -8, 605L -8, 680O 24, 830S -5, 970G 0", nphut: "140S .1, 780L .1, 950G 0", ngio: "140S .36, 780L .36, 950G 0",
    x, y,
  }), ...anNha(DUR, VONG, { x, y, van: 1.8 }) }, { tron: true }),
  ve: goc.ve,
};
