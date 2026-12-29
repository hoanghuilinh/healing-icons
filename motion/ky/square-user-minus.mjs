import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veO } from "./square-user-plus.mjs";
const VIEN = "M9.3004 2.7505H4.75C3.645 2.7505 2.75 3.6455 2.75 4.7505V13.2505C2.75 14.3555 3.645 15.2505 4.75 15.2505H13.25C14.355 15.2505 15.25 14.3555 15.25 13.2505V6.2505";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DUR = 860, T = 325, DAI = 8, YEN = "M17.25 3.25H12.25", DONG = `M17.25 3.25H${17.25 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 12.25, 17.25], [155, "O", 13.85, 15.65], [200, "L", 13.85, 15.65], [T, "F", 11.7, 17.12], [425, "O", 9.95, 17.12], [465, "L", 9.95, 17.12], [635, "G", 12.5, 17.12], [760, "G", 12.25, 17.12], [DUR - 2, "S", 12.25, 17.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài lao vào miệng khung, húc khung vuông lùi sang trái, người bên trong thụp đầu xuống né rồi ngẩng lên",
  spec: spec(DUR, {
    tru: { o: "14.75 3.25", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1}L 1, ${DUR}L 0` },
    yen: { o: "14.75 3.25", op: `0L 1, 1L 1, 2L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    goc: { o: "9 9" },
    o: { o: "9 9", tx: `${T}L 0, 440O -1.5, 480L -1.5, 650G .2, 780G 0`, r: `${T}L 0, 440O -3, 480L -3, 650G .6, 780G 0` },
    than: { o: "9 15", up: "o", ty: `${T + 20}L 0, 465O 1.4, 510L 1.4, 680G -.2, 810G 0` },
    dau: { o: "9 7.5", up: "o", ty: `${T + 20}L 0, 475O 1.7, 510L 1.7, 680G -.3, 815G 0`, tx: `${T + 20}L 0, 475O .35, 510L .35, 680G 0` },
  }, { tron: true }),
  ve: veO({ vien: VIEN, dau: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN), goc: netDen("goc", YEN, 4.5) }),
};
