import { H } from "../ky/position-top-left.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Diều mắc cây: ô bị gió giật khỏi góc trên trái, xoay thành con diều hình thoi chao xuống giữa, lượn hích chấm bên phải rồi hích chấm bên dưới nẩy ra, sợi dây căng giật phắt nó ngược lên vọt quá góc, bẹp lại rồi dội về nằm yên",
  ...datO(1040, H, {
    o: { r: `125S -8, 160L -8, 330S 58, 405S 34, 445S 42, ${roi(445, 42, 645, -10)}, 810S 3, 940S 0`, tx: `125S -1, 160L -1, 320S 7, 400S 5, 445S 6, ${roi(445, 6, 645, -5.4)}, 710L -5.4, 850S .7, 970S 0`, ty: `125S -1, 160L -1, 330S 5, 400S 7, 445S 6, ${roi(445, 6, 645, -5.4)}, 710L -5.4, 850S .7, 970S 0` },
    dang: { r: "662L 0, 700O 1.3, 722L 1.3, 850S -.4, 960S 0", b: "662L 0, 700O 1.3, 722L 1.3, 850S -.4, 960S 0" },
  }),
};
