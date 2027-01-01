import { spec } from "./_dung.mjs";
import { tenManh, veManh, CHEO } from "./arrow-down-to-line.mjs";
/** Mũi tên chéo: mũi là góc vuông, thân là lớp màu 2. h, v: 1 là sang phải, xuống dưới; -1 là sang trái, lên trên. Góc ở `mui`, cánh dài 8,0133, thân chéo 14 x 14 như arrow-down-left, -right (icon khác cỡ thì đưa thêm). */
export const hinhCheo = (h, v, mui = [12 + 7 * h, 12 + 7 * v], { dai = 14 * Math.SQRT2, canh = 8.0133, toi = dai + 3, khuc = 6 } = {}) => ({ mui, huong: [h * CHEO, v * CHEO], dai, toi, canh, khuc });
export const HINH = hinhCheo(-1, 1);
const DUR = 900;
export default {
  y: "Mũi tên lùi lên đầu dốc, tuột nhanh xuống góc dưới trái rồi phanh gấp, mũi ghì lại mà đuôi còn trớn nên vểnh cong lên, rơi xuống nhún một cái rồi nằm yên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "160S -3.2, 185L -3.2, 370F 2.7, 540L 2.7, 780S 0", duoi: "160S -2, 190L -2, 370F 2.2, 450O 4.6, 540S 3.4, 780S 0",
      nghieng: "160S 2, 185L 2, 360S 0, 450O -7, 490L -7, 610S 3, 730S -1, 830S 0", uon: "160S 12, 200L 12, 355S 4, 455O -38, 490L -38, 615S 16, 730S -5, 830S 0", cup: "370L 0, 420O -4, 520L -4, 680S 0",
    }),
  }, { tron: true }),
  ve: veManh(HINH, {
    than: ["M5.3333 19.6667c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147L18.2933 4.2933c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147L6.04 19.3733c-.1947.1947-.4507.2933-.7067.2933Z", "M5.3333 19.6667C5.0773 19.6667 4.8213 19.5693 4.6267 19.3733 4.236 18.9827 4.236 18.3493 4.6267 17.9587L18.2933 4.2933C18.684 3.9027 19.3173 3.9027 19.708 4.2933 20.0987 4.684 20.0987 5.3173 19.708 5.708L6.04 19.3733C5.8453 19.568 5.5893 19.6667 5.3333 19.6667Z"],
    dau: ["M13.0147 20H5c-.552 0-1-.448-1-1v-8.0133c0-.552.448-1 1-1s1 .448 1 1v7.0133h7.0147c.552 0 1 .448 1 1s-.448 1-1 1Z", "M13.0147 20H5C4.448 20 4 19.552 4 19V10.9867C4 10.4347 4.448 9.9867 5 9.9867 5.552 9.9867 6 10.4347 6 10.9867V18H13.0147C13.5667 18 14.0147 18.448 14.0147 19 14.0147 19.552 13.5667 20 13.0147 20Z"],
  }),
};
