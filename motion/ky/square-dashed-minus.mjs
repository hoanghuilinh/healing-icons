import { spec, net, AN } from "./_dung.mjs";
import { ghi, khungBon, veBon } from "./square-dashed-download.mjs";
const DUR = 860, T = 205, DAI = 10;
// Lúc nghỉ là nét gốc; lúc động là một nét dài 10 vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và hai đầu tròn không đổi. Mốc: [lúc, đường cong, nửa bề dài].
const MOC = [[0, "L", 3.25], [175, "G", 1.3], [T, "L", 1.3], [T + 80, "F", 2.6], [T + 185, "O", 4.7], [T + 225, "L", 4.7], [620, "G", 3.1], [750, "G", 3.25]];
export default {
  y: "Dấu trừ co ngắn về giữa, bốn góc khung khép vào theo chiều ngang, dấu trừ bung dài ra hai bên đẩy bốn góc giãn rộng, rồi tất cả thu về vừa khít",
  spec: spec(DUR, {
    yen: { o: "9 9", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    tru: { o: "9 9", tx: ghi(MOC, (a) => 3.25 - a), d: ghi(MOC, (a) => 1 - (2 * a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    ...khungBon([[45, "L", 0, 0, 0, 0], [225, "G", 0.75, 0, -0.75, 0], [T + 50, "L", 0.75, 0, -0.75, 0], [T + 130, "F", 0.25, 0.1, -0.25, -0.1], [T + 235, "O", -1.45, 0.4, 1.45, -0.4], [T + 260, "L", -1.45, 0.4, 1.45, -0.4], [645, "G", 0.18, -0.05, -0.18, 0.05], [775, "G", 0, 0, 0, 0]]),
  }, { tron: true }),
  ve: veBon((c) => net("yen", "M5.75 9H12.25", c) + net("tru", `M5.75 9H${5.75 + DAI}`, c, AN)),
};
