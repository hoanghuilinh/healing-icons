import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veO } from "./square-user-plus.mjs";
const VIEN = "M12.4005 3.6673H6.3333C4.86 3.6673 3.6667 4.8607 3.6667 6.334V17.6673C3.6667 19.1407 4.86 20.334 6.3333 20.334H17.6667C19.14 20.334 20.3333 19.1407 20.3333 17.6673V8.334";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DUR = 860, T = 325, DAI = 10.6667, YEN = "M23 4.3333H16.3333", DONG = `M23 4.3333H${23 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 16.3333, 23], [155, "O", 18.4667, 20.8667], [200, "L", 18.4667, 20.8667], [T, "F", 15.6, 22.8267], [425, "O", 13.2667, 22.8267], [465, "L", 13.2667, 22.8267], [635, "G", 16.6667, 22.8267], [760, "G", 16.3333, 22.8267], [DUR - 2, "S", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài lao vào miệng khung, húc khung vuông lùi sang trái, người bên trong thụp đầu xuống né rồi ngẩng lên",
  spec: spec(DUR, {
    tru: { o: "19.6667 4.3333", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1}L 1, ${DUR}L 0` },
    yen: { o: "19.6667 4.3333", op: `0L 1, 1L 1, 2L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    goc: { o: "12 12" },
    o: { o: "12 12", tx: `${T}L 0, 440O -2, 480L -2, 650G .2667, 780G 0`, r: `${T}L 0, 440O -3, 480L -3, 650G .6, 780G 0` },
    than: { o: "12 20", up: "o", ty: `${T + 20}L 0, 465O 1.8667, 510L 1.8667, 680G -.2667, 810G 0` },
    dau: { o: "12 10", up: "o", ty: `${T + 20}L 0, 475O 2.2667, 510L 2.2667, 680G -.4, 815G 0`, tx: `${T + 20}L 0, 475O .4667, 510L .4667, 680G 0` },
  }, { tron: true }),
  ve: veO({ vien: VIEN, dau: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN), goc: netDen("goc", YEN, 6) }),
};
