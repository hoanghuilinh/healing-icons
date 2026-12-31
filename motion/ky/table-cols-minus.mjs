import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { keDoc, haiCot } from "./table-cols-plus.mjs";
/** Dấu trừ là một nét liền dài 5: mốc [lúc, đường cong, độ dài, tâm dời ngang, tâm dời dọc]. d rút một đầu, tx bù nửa phần đã rút nên luôn co giãn quanh tâm, độ dày và đầu tròn không đổi. */
export const truCo = (o, moc) => ({ o, d: ghi(moc, (l) => Math.max(0, 1 - l / 6.6667)), tx: ghi(moc, (l, x) => x - Math.max(0, 6.6667 - l) / 2), sx: ghi(moc, (l) => Math.max(1, l / 6.6667)), ty: ghi(moc, (l, x, y = 0) => y) });
const TRU = "M22.3333 19H15.6667", DUR = 880;
export default {
  y: "Dấu trừ co ngắn về giữa, đường kẻ dọc trượt sang phải làm cột phải hẹp lại, rồi dấu trừ kéo dài bật ra đẩy đường kẻ về chỗ",
  spec: spec(DUR, {
    tru: truCo("19 19", [[165, "O", 2.2667, 0.4667], [290, "L", 2.2667, 0.4667], [400, "F", 6.6667, 0], [465, "O", 7.4667, 0], [500, "L", 7.4667, 0], [660, "G", 6.4667, 0], [780, "G", 6.6667, 0]]),
    than: { o: "4 20.6667", tx: "60L 0, 230S .4, 350L .4, 485S -.8, 520L -.8, 680G .08, 800G 0", r: "60L 0, 230S .6, 350L .6, 485S -1.5, 520L -1.5, 680G .3, 800G 0" },
    ...keDoc(DUR, 15, [[60, "L", 0], [235, "S", 2.4], [340, "L", 2.4], [480, "S", -0.9333], [520, "L", -0.9333], [680, "G", 0.08], [800, "G", 0]]),
  }, { tron: true }),
  ve: haiCot({
    y: 15,
    // Phần kéo dài bên trái cột phải thu dần xuống dưới, để lúc đường kẻ quá đà không lòi một dải mảnh sát dấu.
    phai: "M17.6667 2.6667H6.6667V18.6H12.4667L13 17.6547C13.4947 16.6787 14.4987 16 15.6667 16H21.3333V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z",
    phaiD: "M17.6667 2.6667H6.6667V21.3333H13.8053C13.1173 20.7827 12.6667 19.9467 12.6667 19C12.6667 17.3453 14.0133 16 15.6667 16H21.3333V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z",
    ho: netDen("tru", TRU, 5.68),
  }, (c) => net("tru", TRU, c)),
};
