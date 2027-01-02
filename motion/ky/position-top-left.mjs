import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [3.6667, 3.6667, 11, 11], cham: ["c40", "c30", "c41", "c03", "c42", "c43", "c04", "c14", "c24", "c34", "c44"] };
export default {
  y: "Diều mắc cây: ô bị gió giật khỏi góc trên trái, xoay thành con diều hình thoi chao xuống giữa, lượn quẹt chấm bên phải rồi quẹt chấm bên dưới, sợi dây căng giật phắt nó ngược lên góc, bẹp vào góc rồi phồng lại nằm yên",
  ...datO(940, H, {
    o: { r: `110S -5, 140L -5, 300S 52, 385S 36, 440S 45, ${roi(440, 45, 570, -4)}, 740S 2, 850S 0`, tx: `110S -.4, 140L -.4, 300S 6.6, 385S 4.8, 440S 5.7, ${roi(440, 5.7, 570, -1.4)}, 625L -1.4, 760S .4, 870S 0`, ty: `110S -.4, 140L -.4, 300S 4.6, 385S 6.6, 440S 5.7, ${roi(440, 5.7, 570, -1.4)}, 625L -1.4, 760S .4, 870S 0` },
    dang: { r: "575L 0, 612O 1.2, 632L 1.2, 780S -.4, 880S 0", b: "575L 0, 612O 1.2, 632L 1.2, 780S -.4, 880S 0" },
  }),
};
