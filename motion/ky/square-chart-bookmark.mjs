import { spec } from "./_dung.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
import { dai } from "./file-bookmark.mjs";
export const D = dai(20, 1);
const DUR = 880, T = 295;
export const O = { x: 0, tren: 13, phai: 13.112 };
/** Ba cột cùng bị kéo xuống còn dài `con`, giữ `giu` ms rồi mọc lại lần lượt từ trái sang phải, cách nhau `cach` ms. */
export const bang = (con, { giu, cach, mau = [45, 130] }) => ({ cao: [5.6667, 8.6667, 2.6667].map((d) => con - d), nhip: [0, 1, 2].map((i) => [[mau[0], "F", 0.5], [mau[1], "O", 1], [giu + i * cach, "L", 1], [giu + i * cach + 130, "O", [-0.2, -0.13, -0.4][i]], [giu + i * cach + 245, "G", 0]]) });
export default {
  y: "Dải đánh dấu cuộn rụt lên rồi thả tuột xuống dài hết cỡ, kéo cả ba cột tụt xuống bằng nhau và khung trĩu về phía dải, dải co bật lên thì ba cột mọc lại lần lượt từ trái sang phải",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, ...bang(1.2, { giu: 160, cach: 50 }), nghieng: 3, keo: [0, 0.6], nhipK: [[135, "O", 1], [165, "L", 1], [320, "G", -0.3], [440, "G", 0]],
      rut: { phai: "200L 0, 330S 1, 425O 2, 465L 2, 610G 0" },
    }),
    // Dải chạm mép trên và mép phải: lúc động giữ lùi vào 0,16.
    ...D.bp(DUR, [[2, "L", 0.16, 0], [160, "O", 0.16, -2.5], [190, "G", 0.16, -2.5], [345, "F", 0.16, 2.1], [430, "O", 1, 3.1], [465, "G", 1, 3.1], [615, "G", 0.16, -1], [750, "G", 0.16, 0], [878.6, "L", 0.16, 0], [879.3, "L", 0, 0]], "2L -.16, 878.6L -.16, 879.3L 0"),
  }, { tron: true }),
  ve: veChart({
    ...O, ho: D.ho,
    khuyet: "M14 4.3333V9.6667C14 10.88 14.7307 11.9733 15.852 12.4387C16.7283 12.8013 17.7083 12.7236 18.5039 12.2627C18.6792 12.1611 18.8313 12.3921 19 12.6667H30V0H14Z",
    khuyetT: "M14 3.3333V9.6667C14 10.8801 14.7309 11.974 15.852 12.4383C16.9729 12.9027 18.2633 12.646 19.1213 11.788L20 10.9093H30V0H14Z",
  }, D.ve),
};
