import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veVong } from "./circle-user-check.mjs";
const VONG = "M9.9691 1.8228C9.6515 1.7801 9.3298 1.7505 9 1.7505C4.996 1.7505 1.75 4.9966 1.75 9.0005C1.75 13.0044 4.996 16.2505 9 16.2505C13.004 16.2505 16.25 13.0044 16.25 9.0005C16.25 8.2144 16.1193 7.4595 15.8877 6.7505";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DUR = 860, T = 325, DAI = 8, YEN = "M17.25 3.75H12.25", DONG = `M17.25 3.75H${17.25 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 12.25, 17.25], [155, "O", 13.85, 15.65], [200, "L", 13.85, 15.65], [T, "F", 11.7, 17.12], [425, "O", 10, 17.12], [465, "L", 10, 17.12], [635, "G", 12.5, 17.12], [765, "G", 12.25, 17.12], [DUR - 1.4, "L", 12.25, 17.12]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài phóng vào trong vòng, đẩy vòng tròn lùi sang trái, người bên trong bị xô ngả theo rồi đứng thẳng lại",
  spec: spec(DUR, {
    tru: { o: "14.75 3.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    yen: { o: "14.75 3.75", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    vong: { o: "9 9", tx: `${T}L 0, 440O -.8, 480L -.8, 650G .15, 780G 0`, r: `${T}L 0, 440O -6, 480L -6, 650G 1, 780G 0` },
    than: { o: "9 15", up: "vong", tx: `${T + 20}L 0, 465O -.9, 505L -.9, 680G .25, 810G 0`, ty: `${T + 20}L 0, 465O .5, 505L .5, 680G -.15, 810G 0` },
    dau: { o: "9 7.75", up: "vong", tx: `${T + 20}L 0, 475O -1.3, 515L -1.3, 695G .35, 820G 0`, ty: `${T + 20}L 0, 475O .75, 515L .75, 695G -.2, 820G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN), goc: netDen("vong", YEN, 4.48) }),
};
