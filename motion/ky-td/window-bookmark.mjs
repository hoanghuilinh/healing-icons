import { spec } from "./_td.mjs";
import goc, { keoRem } from "../ky/window-bookmark.mjs";
const DUR = 900, T = 335;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên, cửa sổ nhấc theo, rồi dải buông rơi bung dài hẳn ra khỏi khung, sức nặng giật thanh tiêu đề giãn sâu xuống như hộp rèm bị kéo dây, đuôi chữ V tung rộng sang trái, quất trả sang phải rồi rủ yên, thanh tiêu đề bật lên lại, hai chấm nháy lần lượt",
  spec: spec(DUR, keoRem(DUR, {
    ke: `${T}L 0, ${T + 110}O 3.4, ${T + 150}L 3.4, ${T + 300}G 0`, khung: { o: "12 12", ty: `180S -1.8, ${T - 20}L -1.8, ${T + 110}O .4, ${T + 150}L .4, ${T + 300}G -1.3, ${T + 440}G .15, ${T + 530}G 0` },
    day: "260L 0, 390O -2.2, 530L -2.2, 710G 0", vung: { k: `180S 9, 210L 9, ${T}F 2, ${T + 135}O -20, ${T + 300}G 13, ${T + 430}G -4, ${T + 530}G 0` },
    moc: [[0, "L", 0, 0], [180, "S", -2.4, -4.8], [210, "G", -2.4, -4.8], [T, "F", 0, 2.4], [T + 110, "O", 3, 3.4], [T + 150, "L", 3, 3.4], [T + 300, "G", -1.3, -1.7], [T + 440, "G", 0.2, 0.3], [T + 530, "G", 0, 0]], tx: "0L 0", t1: T + 25, t2: T + 135,
  }), { tron: true }),
  ve: goc.ve,
};
