import { spec, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { nguoi } from "./user-alert.mjs";
const DUR = 880, T = 340, D = dai(20, 14.3333);
// Khoảng hở 1,5 như hình gốc, một mảng liền kéo thẳng xuống dưới đầu dải: đuôi rụt lên thì vai không lòi góc ra.
const HO = den("dau2", "M14 32V15.6667A4.3333 4.3333 0 0 1 18.3333 11.3333H29.3333V32z");
export default {
  y: "Dải đánh dấu nhấc lên cuộn đuôi rồi thả tuột xuống dài hết cỡ, đuôi chữ V chạm đáy làm người nhún xuống, đầu dải co theo thì người bật thẳng lên",
  spec: spec(DUR, {
    // Bên phải người còn trống tới ngang cổ nên dải dài thêm được 1,7. Đáy và mép phải dải chạm 24: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.16], [150, "O", -1.2, -2.8], [180, "G", -1.2, -2.8], [T, "F", -2.4, -0.16], [T + 55, "L", -2.4, -0.16], [T + 190, "G", 0.1333, -1], [700, "G", -0.16, -0.16], [878.6, "G", -0.1333, -0.1333], [879.3, "L", 0, 0]], "2L -.16, 780L -.16, 878.6G -.1333, 879.3L 0"),
    than: { o: "12 22.6667", ty: `${T}L 0, 430O 1, 455L 1, 580G -.4667, 700G .08, 800G 0` },
    vai: { o: "12 22.6667", up: "than", sy: `${T}L 1, 435O .95, 460L .95, 585G 1.03, 705G 1` },
    mat: { o: "12 6", up: "than", ty: `${T + 15}L 0, 450O .8, 475L .8, 600G -.5333, 725G .0667, 820G 0`, tx: `${T + 15}L 0, 450O .2, 475L .2, 610G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M13.6401 13.1879C13.1079 13.0785 12.5644 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.284 21.2019 9.4452 21.666 12 21.666C12.3472 21.666 12.6697 21.64 13 21.6217", ho: HO }, D.ve),
};
