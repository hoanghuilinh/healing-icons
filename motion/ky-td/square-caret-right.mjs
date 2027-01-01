import { hopCaret } from "../ky/square-caret-down.mjs";
import { D } from "../ky/square-caret-right.mjs";
export default {
  y: "Đầu máy khởi hành hết ga: tam giác giật tới một nấc, khựng lấy hơi, giật nấc nữa dài hơn kéo hộp nhích theo, khựng, rồi phụt thẳng vào vách phải, vách ưỡn ra, cả hộp bốc đầu lao khỏi khung, hạ xuống dúi nhẹ rồi lăn về",
  ...hopCaret(1120, D, {
    h: { o: "4.6667 21.3333", tx: "225L 0, 315O .6, 440L .4, 545L .4, 665O 5.8, 705L 5.8, 930S -.6, 1070G 0", r: "545L 0, 670O -9, 700L -9, 870S 2, 1020G 0" },
    phai: "543L 0, 635O 1.4, 695L 1.4, 850S -.3, 970S 0", trai: "550L 0, 620S -.5, 695L -.5, 860S .3, 980S 0",
  }, {
    o: "9.3333 12", tx: "100O 1.1, 180S .8, 225L .8, 315O 2.2, 395S 1.6, 450L 1.6, 550F 3, 635O 4.8, 695L 4.8, 930S -.4, 1080G 0",
    sx: "40L 1, 100O 1.12, 200S .9, 235L .9, 315O 1.16, 420S .8, 455L .8, 540F 1.05, 635O .82, 695L .82, 850S 1.06, 980G 1", sy: "200S 1.05, 235L 1.05, 315O .94, 420S 1.12, 455L 1.12, 540F .95, 635O 1.13, 695L 1.13, 850S 1",
  }, 0.16),
};
