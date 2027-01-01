import goc, { huych } from "../ky/full-screen.mjs";
export default {
  y: "Màn hình chật chội trong khung: co rúm vai lại, hất vai trái làm hai góc bên trái văng xoay ra, hất vai phải làm hai góc bên phải văng ra, rồi vươn vai hất tung cả bốn góc ra xa, màn rộng hết cỡ, khung trôi về ôm lại",
  spec: huych(1060, {
    trai: ["155S -1.7, 250L -1.7, 330O 3.7, 420S 3.2, 640L 3.2, 830G -.4, 980G 0", "155S -2.6, 185L -2.6, 250F -.2, 325O 3.7, 440S 3.4, 640L 3.4, 830G -.4, 980G 0"],
    phai: ["155S -1.7, 395L -1.7, 475O 3.7, 565S 3.2, 640L 3.2, 830G -.4, 980G 0", "155S -2.6, 325L -2.6, 395F -.2, 470O 3.7, 560S 3.4, 640L 3.4, 830G -.4, 980G 0"],
    doc: ["155S -1, 525L -1, 615O 3.7, 660L 3.7, 840G -.5, 990G 0", "155S -1.4, 455L -1.4, 525F .6, 615O 3.6, 665S 3.3, 840G -.5, 990G 0"],
    nga: { trai: "250L 0, 330O -12, 500S 0, 525L 0, 615O -10, 665L -10, 840G 0", phai: "395L 0, 470O 12, 525S 6, 615O 10, 665L 10, 840G 0" },
    r: "155S 0, 185L 0, 320O -3, 330L -3, 470O 3, 560S 0",
  }),
  ve: goc.ve,
};
