import goc, { C, da, toi, ham } from "../ky/history.mjs";
import { dongHo, muot, em } from "../ky/clock-rotate-clockwise.mjs";
import { quay } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1080, K = da(DUR, [[0, 0], [150, 48, em], [172, 48, em], [522, -236, toi], [800, -366, ham], [920, -360, muot], [DUR, -360, muot]], -235.9, [735, -367, 900]), bay = (u) => 1 - (1 - u) ** 2;
export default {
  y: "Kim phút là cái chân đá: vung ngược thật cao lấy đà rồi quay lùi vù, cú đá thứ nhất hất cả đồng hồ văng chéo xuống trái, cú thứ hai đá từ dưới đáy hất đồng hồ văng trả lên phải, vòng thời gian quay lùi trong lúc bay, rồi đồng hồ rơi về chỗ khi kim dừng đúng 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: { quay: K.vong, cup: "150S 6, 760L 6, 920G 0", gai: "150S .14, 760L .14, 920G 0" },
    phut: K.phut, gio: `150S -8, ${K.t2 - 30}L -8, ${K.t2 + 75}O 24, 760S -5, 910G 0`, ngio: "150S .36, 740L .36, 900G 0",
    x: quay([[0, 0], [K.t1, 0.6, muot], [K.t1 + 150, -2.7, bay], [K.t2, -2.3, muot], [K.t2 + 170, 2.7, bay], [900, -0.2, muot], [1000, 0, muot], [DUR, 0, muot]]),
    y: quay([[0, 0], [K.t1, -0.5, muot], [K.t1 + 150, 2.3, bay], [K.t2, 2, muot], [K.t2 + 170, -2.7, bay], [900, 0.25, muot], [1000, 0, muot], [DUR, 0, muot]]),
  }), { tron: true }),
  ve: goc.ve,
};
