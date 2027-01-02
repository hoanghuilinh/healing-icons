import { spec } from "./_dung.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
import { hopVach } from "./square-arrow-down-right.mjs";
export const HINH = { mui: [7.6667, 12], huong: [-1, 0], dai: 8.6667, toi: 12, canh: 4.714 };
export const TO = { duo: "M16.3333 13H10.0813L11.708 14.6267C12.0987 15.0173 12.0987 15.6507 11.708 16.0413 11.5133 16.236 11.2573 16.3347 11.0013 16.3347 10.7453 16.3347 10.4893 16.2373 10.2947 16.0413L6.9613 12.708C6.5707 12.3174 6.5707 11.684 6.9613 11.2933L10.2947 7.96C10.6853 7.5693 11.3187 7.5693 11.7093 7.96 12.1 8.3507 12.1 8.984 11.7093 9.3747L10.0827 11.0013H16.3347C16.8867 11.0013 17.3347 11.4493 17.3347 12.0013 17.3347 12.5533 16.8867 13.0013 16.3347 13.0013L16.3333 13Z" };
const DUR = 950;
const B = hopVach(DUR, { cTrai: "216.667L 0, 266.667O 1.5, 366.667S 0, 483.333L 0, 516.667O 1.3, 583.333S 0" }, { khung: { o: "12 12", tx: "216.667L 0, 300O -.7, 500L -.7, 650S -2.5, 700L -2.5, 883.333S 0" } });
export default {
  y: "Thùng nặng trên sàn: mũi tên lùi lại húc vách trái, thùng chỉ nhích một khúc rồi ì ra, mũi lùi lấy đà húc cú nữa mạnh hơn, vách lồi ra và cả thùng trượt dài sang trái, rồi cả hai trôi về chỗ",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH, {
      mui: "133.333S -2.4, 150L -2.4, 216.667F 1, 300O 2, 400S -1.6, 416.667L -1.6, 483.333F 1.6, 533.333O 2.3, 633.333S 3.6, 700L 3.6, 883.333S 0", duoi: "133.333S -.8, 150L -.8, 216.667F 1, 300O 2.4, 400S -.2, 416.667L -.2, 483.333F 1.9, 533.333O 3, 633.333S 3.6, 700L 3.6, 883.333S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
