import { spec } from "./_dung.mjs";
import { ghi } from "../ky-td/_td.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
import { quay, deu } from "./circle-dashed-clock.mjs";
// Chỉ vòng quay trọn vòng; tên co vào giữa thành kim, chao theo đà chứ không quay cùng.
export const H = hinhVong(-45, 1);
/** Làm êm hai đầu đoạn quay. */
export const muot = (u) => u * u * (3 - 2 * u);
const DUR = 960;
export default {
  y: "Mũi tên rút đuôi vào giữa vòng thành cây kim, vòng vặn ngược lấy đà rồi quay tít trọn vòng như con quay, kim bị cuốn chao sang phải rồi lắc về trái, vòng khựng lại đúng khe thì kim chỉ đúng góc và cắm đuôi vào khe",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "150S .9, 690L .9, 800G -.5, 845L -.5, 925G 0", duoi: "150S 3.7, 690L 3.7, 805G -.5, 850L -.5, 925G 0",
    g1: "70S 18, 190L 18, 260S 10, 560L 10, 660S 18, 760L 18, 845G 0", g2: "150S 30, 200L 30, 270S 20, 560L 20, 660S 30, 770L 30, 870G 24.44", ranh: "110L 0, 170S 3, 808L 3, 842G 0",
    xoay: ghi(quay([[0, 0], [70, 0, muot], [180, -16, muot], [195, -16, muot], [605, 366, (u) => deu(u, 0.22)], [685, 360, muot], [DUR, 360, muot]]), DUR),
    nga: "70L 0, 185S -9, 400S 30, 545S -14, 640S 5, 690S 0",
  }), { tron: true }),
  ve: veVongTen(H, "M5.164 18.836c-3.7747-3.7747-3.7747-9.896 0-13.6707 3.7747-3.7747 9.896-3.7747 13.6707 0s3.7747 9.896 0 13.6707c-2.7667 2.7667-6.792 3.5053-10.232 2.2173", "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12c0 2.5813.9227 4.9507 2.4547 6.7987l8.7987-8.7987h-3.5853c-.552 0-1-.448-1-1s.448-1 1-1h6c.552 0 1 .448 1 1v6c0 .552-.448 1-1 1s-1-.448-1-1v-3.5853L5.2013 20.212c1.8467 1.532 4.2173 2.4547 6.7987 2.4547 5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z", true),
};
