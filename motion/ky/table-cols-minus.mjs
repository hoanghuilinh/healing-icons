import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { keDoc, haiCot } from "./table-cols-plus.mjs";
/** Dấu trừ là một nét liền dài 5: mốc [lúc, đường cong, độ dài, tâm dời ngang, tâm dời dọc]. d rút một đầu, tx bù nửa phần đã rút nên luôn co giãn quanh tâm, độ dày và đầu tròn không đổi. */
export const truCo = (o, moc) => ({ o, d: ghi(moc, (l) => Math.max(0, 1 - l / 5)), tx: ghi(moc, (l, x) => x - Math.max(0, 5 - l) / 2), sx: ghi(moc, (l) => Math.max(1, l / 5)), ty: ghi(moc, (l, x, y = 0) => y) });
const TRU = "M16.75 14.25H11.75", DUR = 880;
export default {
  y: "Dấu trừ co ngắn về giữa, đường kẻ dọc trượt sang phải làm cột phải hẹp lại, rồi dấu trừ kéo dài bật ra đẩy đường kẻ về chỗ",
  spec: spec(DUR, {
    tru: truCo("14.25 14.25", [[165, "O", 1.7, 0.35], [290, "L", 1.7, 0.35], [400, "F", 5, 0], [465, "O", 5.6, 0], [500, "L", 5.6, 0], [660, "G", 4.85, 0], [780, "G", 5, 0]]),
    than: { o: "3 15.5", tx: "60L 0, 230S .3, 350L .3, 485S -.6, 520L -.6, 680G .06, 800G 0", r: "60L 0, 230S .6, 350L .6, 485S -1.5, 520L -1.5, 680G .3, 800G 0" },
    ...keDoc(DUR, 11.25, [[60, "L", 0], [235, "S", 1.8], [340, "L", 1.8], [480, "S", -0.7], [520, "L", -0.7], [680, "G", 0.06], [800, "G", 0]]),
  }, { tron: true }),
  ve: haiCot({
    y: 11.25,
    // Phần kéo dài bên trái cột phải thu dần xuống dưới, để lúc đường kẻ quá đà không lòi một dải mảnh sát dấu.
    phai: "M13.25 2H5V13.95H9.35L9.75 13.241C10.121 12.509 10.874 12 11.75 12H16V4.75C16 3.233 14.767 2 13.25 2Z",
    phaiD: "M13.25 2H5V16H10.354C9.838 15.587 9.5 14.96 9.5 14.25C9.5 13.009 10.51 12 11.75 12H16V4.75C16 3.233 14.767 2 13.25 2Z",
    ho: netDen("tru", TRU, 4.26),
  }, (c) => net("tru", TRU, c)),
};
