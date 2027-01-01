import goc, { K } from "../ky/aspect-ratio-horizontal-2.mjs";
// Hai cú khớp lần lượt: góc trên đập trước làm khung thẳng lại một nửa, góc dưới đập nốt thì khung mới ngay.
export default {
  y: "Khung đổ nghiêng hẳn, hai góc ngắm trượt ngược nhau vào giữa; góc trên phóng ra đập cạnh phải làm khung ngóc dậy một nửa, góc dưới phóng ra đập cạnh trái, khung bật quá đà sang bên kia rồi nằm ngay ngắn",
  spec: K.spec(1020, {
    ca: { r: "60L 0, 270S -24, 400L -24, 500S -11, 560L -11, 690S 8, 850S -2, 970G 0", ty: "60L 0, 270S 1.6, 400L 1.6, 500S -.4, 555L -.4, 680S -2.6, 860S .4, 970G 0" },
    ga: { tx: "240S -4, 280L -4, 425S 1.05, 590L 1.05, 790S -.3, 950G 0" }, gb: { tx: "240S 4, 440L 4, 585S -1.05, 660L -1.05, 830S .3, 960G 0" },
  }),
  ve: goc.ve,
};
