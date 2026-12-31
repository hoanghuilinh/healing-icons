import { spec, AN } from "./_dung.mjs";
import { veGhimTrong } from "./pin-check.mjs";
// Như file-minus: lúc nghỉ là nét gốc, lúc động là một nét dài vẽ bao nhiêu dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 12, P = 18;
/** Dấu trừ theo mốc [lúc, đường cong, nửa chiều dài], luôn cân giữa ghim (x = 12). day: dãy mốc giữ độ dày của nét khi ghim bẹp. */
export const truGiua = (moc, dur, day) => {
  const theo = (f) => moc.map(([t, e, n]) => `${t}${e} ${f(n).toFixed(4)}`).join(", ");
  return {
    tru: { o: "12 10.3333", up: "than", tx: theo((n) => 12 + n - P), d: theo((n) => (1 - (2 * n) / DAI) / 1.01), sy: day, op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` },
    yen: { o: "12 10.3333", up: "than", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` },
  };
};
const DUR = 860;
export default {
  y: "Dấu trừ co lại thành một chấm làm cây ghim thót người theo, rồi bật dài ra hai bên chống phình hai vách, cây ghim bị kéo bè ngang và lùn hẳn xuống, dấu trừ thu về thì ghim đứng thẳng lại",
  spec: spec(DUR, {
    than: { o: "12 22.6667", sx: "150O .94, 195L .94, 330F 1.06, 410O 1.1, 465L 1.1, 610G .975, 740G 1", sy: "150O 1.04, 195L 1.04, 330F .91, 410O .855, 465L .855, 610G 1.03, 740G 1" },
    ...truGiua([[0, "L", 3.3333], [150, "O", 0.9], [195, "L", 0.9], [330, "F", 4.7], [410, "O", 5.35], [465, "L", 5.35], [620, "G", 3], [750, "G", 3.3333]], DUR, "150O .96, 195L .96, 330F 1.09, 410O 1.15, 465L 1.15, 610G .98, 740G 1"),
  }, { tron: true }),
  ve: veGhimTrong((ve, y) => ve("yen", `M15.3333 ${10.3333 + y}H8.6667`) + ve("tru", `M${P} ${10.3333 + y}H${P - DAI}`).replace("/>", `${AN}/>`)),
};
