import { H } from "../ky/position-top-left.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Diều mắc cây: ô bị gió giật khỏi góc trên trái, xoay thành con diều hình thoi chao xa xuống phía đối diện, lượn hất chấm bên phải văng ra rồi hất chấm bên dưới văng ra, sợi dây căng giật phắt nó ngược lên vọt quá góc, bẹp lại rồi dội về nằm yên",
  ...datO(1040, H, {
    o: { r: `125S -8, 160L -8, 340S 58, 425S 34, 470S 42, ${roi(470, 42, 660, -10)}, 810S 3, 940S 0`, tx: `125S -1, 160L -1, 340S 9.4, 430S 6.4, 470S 7.6, ${roi(470, 7.6, 660, -5.4)}, 710L -5.4, 850S .7, 970S 0`, ty: `125S -1, 160L -1, 350S 6.4, 430S 9.4, 470S 8, ${roi(470, 8, 660, -5.4)}, 710L -5.4, 850S .7, 970S 0` },
    dang: { r: "655L 0, 692O 1.3, 715L 1.3, 850S -.4, 960S 0", b: "655L 0, 692O 1.3, 715L 1.3, 850S -.4, 960S 0" },
  }),
};
