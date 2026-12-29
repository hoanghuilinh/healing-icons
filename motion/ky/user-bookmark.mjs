import { spec, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { nguoi } from "./user-alert.mjs";
const DUR = 880, T = 340, D = dai(15, 10.75);
// Khoảng hở 1,5 như hình gốc, một mảng liền kéo thẳng xuống dưới đầu dải: đuôi rụt lên thì vai không lòi góc ra.
const HO = den("dau2", "M10.5 24V11.75A3.25 3.25 0 0 1 13.75 8.5H22V24z");
export default {
  y: "Dải đánh dấu nhấc lên cuộn đuôi rồi thả tuột xuống dài hết cỡ, đuôi chữ V chạm đáy làm người nhún xuống, đầu dải co theo thì người bật thẳng lên",
  spec: spec(DUR, {
    // Bên phải người còn trống tới ngang cổ nên dải dài thêm được 1,7. Đáy và mép phải dải chạm 18: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.12], [150, "O", -0.9, -2.1], [180, "G", -0.9, -2.1], [T, "F", -1.8, -0.12], [T + 55, "L", -1.8, -0.12], [T + 190, "G", 0.1, -0.75], [700, "G", -0.12, -0.12], [878.6, "G", -0.1, -0.1], [879.3, "L", 0, 0]], "2L -.12, 780L -.12, 878.6G -.1, 879.3L 0"),
    than: { o: "9 17", ty: `${T}L 0, 430O .75, 455L .75, 580G -.35, 700G .06, 800G 0` },
    vai: { o: "9 17", up: "than", sy: `${T}L 1, 435O .95, 460L .95, 585G 1.03, 705G 1` },
    mat: { o: "9 4.5", up: "than", ty: `${T + 15}L 0, 450O .6, 475L .6, 600G -.4, 725G .05, 820G 0`, tx: `${T + 15}L 0, 450O .15, 475L .15, 610G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M10.2301 9.8909C9.83089 9.8089 9.42329 9.7505 8.99999 9.7505C6.44899 9.7505 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.46299 15.9014 7.08389 16.2495 8.99999 16.2495C9.26039 16.2495 9.50229 16.23 9.74999 16.2163", ho: HO }, D.ve),
};
