import { spec } from "./_td.mjs";
import goc, { doc } from "../ky/bug-slash.mjs";
// Bò sang trái, sang phải trước khi bị chém: hai nửa đi cùng nhau.
const BO = { r2: "95O 2, 200S -5, 305S 1.5, 372S 0", tx2: "95O -.7, 200S .8, 305S -.4, 372S 0", ty2: "95O 0, 200S -.7, 305S 0" };
export default {
  y: "Con bọ lạch bạch bò qua bò lại, chân quờ lia lịa thì vạch lao từ ngoài góc xuống chém phập, hai nửa bắn trượt xa nhau dọc mặt cắt, đầu thụt hẳn vào thân, chân co quắp giật giật rồi duỗi về",
  spec: spec(1060, {
    vach: { o: "12 12", ...doc("20L 0, 215G 2.5, 290L 2.5, 380F -1.1, 430O -1.9, 680G .25, 840G 0") },
    tren: { o: "12 12", ...BO, ...doc("370L 0, 495O -2.5, 555L -2.5, 750G .4, 910G 0") },
    duoi: { o: "12 12", ...BO, tx: "374L 0, 500O 2.3, 560L 2.3, 755G -.2, 915G 0", ty: "374L 0, 500O -.2, 560L -.2, 755G 0", r: "374L 0, 500O -8, 560L -8, 755G 1.6, 915G 0" },
    dau: { o: "12 7.6667", up: "tren", ty: "100O -.6, 230S .4, 370G 0, 490O 1.2, 560L 1.2, 760G -.5, 920G 0" },
    c1: { o: "6.3333 13", up: "tren", r: "70O 20, 150S -20, 230S 19, 305S -14, 372S 0, 495O -36, 530S -28, 565S -36, 770G 10, 940G 0" },
    c2: { o: "6.3333 9.6667", up: "tren", r: "90O 17, 170S -13, 250S 17, 320S -10, 372S 0, 500O 36, 535S 28, 570S 36, 780G -9, 950G 0" },
    c3: { o: "17.6667 13", up: "duoi", r: "80O 20, 160S -19, 240S 18, 315S -12, 374S 0, 505O -40, 540S -32, 575S -40, 785G 9, 955G 0" },
    c4: { o: "17.6667 16.3333", up: "duoi", r: "95O 18, 175S -12, 255S 17, 325S -9, 374S 0, 510O 42, 545S 34, 580S 42, 795G -9, 965G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
