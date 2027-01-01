import { spec, AN } from "./_dung.mjs";
import { khuyet, nguoiTen } from "./user-arrow-left.mjs";
const VAI = "M14.1856 13.3125C13.4888 13.1176 12.7596 13.0007 12 13.0007 8.5987 13.0007 5.6813 15.0407 4.388 17.9607 3.9013 19.0607 4.504 20.3259 5.6507 20.6876 7.284 21.2019 9.4453 21.6661 12 21.6661 13.1495 21.6661 14.1885 21.5528 15.164 21.4008";
const LO = "M20.4 27L16.6313 22.1751C16.1384 21.5427 15.9341 20.7584 16.0184 20H15.6665C14.0097 20 12.6666 18.6569 12.6666 17 12.6666 15.3432 14.0097 14 15.6665 14H16.0184C15.9792 13.6473 16.0024 13.2891 16.088 12.9431L17.2 8.4H36V27Z";
export const DUR = 900;
/** Ném mũi tên: ten là đầu tên, duoi là đuôi tên rời đi trễ hơn (chỉ hiện lúc thân tên bị kéo dài, từ hien[0] tới hien[1]). */
export const nem = ({ ten, duoi, hien: [a, b], nguoi, dau }) => spec(DUR, {
  ten: { o: "12 12", tx: ten }, duoi: { o: "12 12", tx: duoi, op: `0L 0, ${a}L 0, ${a + 1}L 1, ${b}L 1, ${b + 1}L 0` },
  lo: khuyet(DUR, duoi, nguoi, [15.6667, 17]),
  nguoi: { o: "12 22.6667", ...nguoi }, vai: { o: "12 22.6667", up: "nguoi" }, dau: { o: "12 6", up: "nguoi", ...dau },
}, { tron: true });
export default {
  y: "Người ngả ra sau kéo mũi tên về lấy đà, rồi quăng người tới phóng mũi tên vọt sang phải, thân tên giãn dài đuôi đuổi theo sau, đầu chúi theo đà rồi người giật ngược về đứng thẳng",
  spec: nem({
    ten: "200G -2.5, 250L -2.5, 360O .52, 500L .52, 690G -.2, 830G 0", duoi: "200G -2.5, 290L -2.5, 420G .52, 500L .52, 690G -.2, 830G 0", hien: [254, 424],
    nguoi: { tx: "200G -1.6, 240L -1.6, 390O -.8, 460L -.8, 670G .2, 820G 0", r: "200G -9, 240L -9, 390O 10, 460L 10, 670G -3, 820G 0" },
    dau: { tx: "200G -.6, 240L -.6, 410O 1.5, 470L 1.5, 690G -.5, 830G 0", ty: "200G .2, 240L .2, 410O .5, 470L .5, 690G 0" },
  }),
  ve: nguoiTen(VAI, LO, [["duoi", "M22.3333 17H15.6667", AN], ["ten", "M22.3333 17H15.6667"], ["ten", "M19 13.6667L22.3333 17L19 20.3333"]]),
};
