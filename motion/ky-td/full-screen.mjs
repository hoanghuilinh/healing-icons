import goc, { huych } from "../ky/full-screen.mjs";
export default {
  y: "Màn hình chật chội trong khung: co rúm vai lại, hất vai trái làm hai góc bên trái văng xoay ra, hất vai phải làm hai góc bên phải văng ra, rồi vươn cao hết cỡ hất tung cả bốn góc ra xa, khung trôi về ôm lại",
  spec: huych(1060, {
    trai: ["155S -1.7, 250L -1.7, 340O 3.4, 420S 2.5, 640L 2.5, 830G -.4, 980G 0", "155S -2.6, 185L -2.6, 250F 0, 325O 4, 440S 3.2, 640L 3.2, 830G -.4, 980G 0"],
    phai: ["155S -1.7, 395L -1.7, 485O 3.4, 565S 2.5, 640L 2.5, 830G -.4, 980G 0", "155S -2.6, 325L -2.6, 395F 0, 470O 4, 560S 3.2, 640L 3.2, 830G -.4, 980G 0"],
    doc: ["155S -1, 525L -1, 625O 4.4, 665L 4.4, 840G -.5, 990G 0", "155S -1.4, 455L -1.4, 525F .7, 615O 4.9, 665L 4.9, 840G -.5, 990G 0"],
    nga: { trai: "250L 0, 340O -14, 500S 0, 525L 0, 630O -12, 665L -12, 840G 0", phai: "395L 0, 470O 14, 525S 6, 630O 12, 665L 12, 840G 0" },
    r: "155S 0, 185L 0, 320O -5, 330L -5, 470O 5, 560S 0",
  }),
  ve: goc.ve,
};
