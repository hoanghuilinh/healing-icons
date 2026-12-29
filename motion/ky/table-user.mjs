import { spec, mang, khoet, den } from "./_dung.mjs";
import { keChu, bangDau } from "./table-download.mjs";
const DAU = "M13.5 12C14.3284 12 15 11.3284 15 10.5C15 9.6716 14.3284 9 13.5 9C12.6716 9 12 9.6716 12 10.5C12 11.3284 12.6716 12 13.5 12Z", VAI = "M15.6011 17H11.399C10.9923 17 10.6085 16.8013 10.3717 16.4683C10.1393 16.1407 10.0787 15.7207 10.2096 15.3453C10.6979 13.943 12.0201 13.0001 13.5001 13.0001C14.9801 13.0001 16.3023 13.943 16.7911 15.3458C16.9215 15.7208 16.8609 16.1407 16.6285 16.4684C16.3917 16.8014 16.0078 17 15.6011 17Z";
// Khe 0,9 đi theo đầu, như file-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const QUANH = "M11.1 10.5a2.4 2.4 0 0 0 4.8 0z", nguoi = (c) => khoet(den("dau", QUANH), mang("vai", VAI, c), "v") + mang("dau", DAU, c), DUR = 860;
export default {
  y: "Người trong ô bảng rụt vai cúi đầu rồi ngẩng phắt lên, vai bè ra, đỉnh đầu đội đường kẻ ngang nhấc lên, vai lùa đường kẻ dọc dạt sang trái, rồi tất cả ngồi lại",
  spec: spec(DUR, {
    dau: { o: "13.5 10.5", ty: "175O 1.15, 230L 1.15, 400G -1.15, 440L -1.15, 610G .08, 750G 0", tx: "175O -.35, 230L -.35, 400G .1, 610G 0" },
    vai: { o: "13.5 17", sy: "175O 1.04, 230L 1.04, 400G .88, 440L .88, 610G 1.03, 750G 1", sx: "175O .93, 230L .93, 400G 1.08, 440L 1.08, 610G .99, 750G 1", ty: "175O .3, 230L .3, 400G -.25, 440L -.25, 610G 0" },
    than: { o: "3 15.5", ty: "325L 0, 440O -.25, 475L -.25, 650G .06, 780G 0", r: "325L 0, 440O -1.8, 475L -1.8, 650G .35, 780G 0" },
    ...keChu(DUR, [[318, "L", 0], [430, "O", -1.25], [470, "L", -1.25], [645, "G", 0.2], [775, "G", 0]], [[355, "L", 0], [470, "O", -0.8], [505, "L", -0.8], [670, "G", 0.12], [790, "G", 0]]),
  }, { tron: true }),
  ve: bangDau(nguoi),
};
