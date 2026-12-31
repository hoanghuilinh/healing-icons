import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veVong } from "./circle-user-check.mjs";
const VONG = "M13.2921 2.4304C12.8687 2.3735 12.4397 2.334 12 2.334C6.6613 2.334 2.3333 6.6621 2.3333 12.0007C2.3333 17.3392 6.6613 21.6673 12 21.6673C17.3387 21.6673 21.6667 17.3392 21.6667 12.0007C21.6667 10.9525 21.4924 9.946 21.1836 9.0007";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DUR = 860, T = 325, DAI = 10.6667, YEN = "M23 5H16.3333", DONG = `M23 5H${23 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 16.3333, 23], [155, "O", 18.4667, 20.8667], [200, "L", 18.4667, 20.8667], [T, "F", 15.6, 22.8267], [425, "O", 13.3333, 22.8267], [465, "L", 13.3333, 22.8267], [635, "G", 16.6667, 22.8267], [765, "G", 16.3333, 22.8267], [DUR - 1.4, "L", 16.3333, 22.8267]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài phóng vào trong vòng, đẩy vòng tròn lùi sang trái, người bên trong bị xô ngả theo rồi đứng thẳng lại",
  spec: spec(DUR, {
    tru: { o: "19.6667 5", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    yen: { o: "19.6667 5", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    vong: { o: "12 12", tx: `${T}L 0, 440O -1.0667, 480L -1.0667, 650G .2, 780G 0`, r: `${T}L 0, 440O -6, 480L -6, 650G 1, 780G 0` },
    than: { o: "12 20", up: "vong", tx: `${T + 20}L 0, 465O -1.2, 505L -1.2, 680G .3333, 810G 0`, ty: `${T + 20}L 0, 465O .6667, 505L .6667, 680G -.2, 810G 0` },
    dau: { o: "12 10.3333", up: "vong", tx: `${T + 20}L 0, 475O -1.7333, 515L -1.7333, 695G .4667, 820G 0`, ty: `${T + 20}L 0, 475O 1, 515L 1, 695G -.2667, 820G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN), goc: netDen("vong", YEN, 5.9733) }),
};
