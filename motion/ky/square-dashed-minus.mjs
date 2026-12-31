import { spec, net, AN } from "./_dung.mjs";
import { ghi, khungBon, veBon } from "./square-dashed-download.mjs";
const DUR = 860, T = 205, DAI = 13.3333;
// Lúc nghỉ là nét gốc; lúc động là một nét dài 10 vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và hai đầu tròn không đổi. Mốc: [lúc, đường cong, nửa bề dài].
const MOC = [[0, "L", 4.3333], [175, "G", 1.7333], [T, "L", 1.7333], [T + 80, "F", 3.4667], [T + 185, "O", 6.2667], [T + 225, "L", 6.2667], [620, "G", 4.1333], [750, "G", 4.3333]];
export default {
  y: "Dấu trừ co ngắn về giữa, bốn góc khung khép vào theo chiều ngang, dấu trừ bung dài ra hai bên đẩy bốn góc giãn rộng, rồi tất cả thu về vừa khít",
  spec: spec(DUR, {
    yen: { o: "12 12", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    tru: { o: "12 12", tx: ghi(MOC, (a) => 4.3333 - a), d: ghi(MOC, (a) => 1 - (2 * a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    ...khungBon([[45, "L", 0, 0, 0, 0], [225, "G", 1, 0, -1, 0], [T + 50, "L", 1, 0, -1, 0], [T + 130, "F", 0.3333, 0.1333, -0.3333, -0.1333], [T + 235, "O", -1.9333, 0.5333, 1.9333, -0.5333], [T + 260, "L", -1.9333, 0.5333, 1.9333, -0.5333], [645, "G", 0.24, -0.0667, -0.24, 0.0667], [775, "G", 0, 0, 0, 0]]),
  }, { tron: true }),
  ve: veBon((c) => net("yen", "M7.6667 12H16.3333", c) + net("tru", `M7.6667 12H${7.6667 + DAI}`, c, AN)),
};
