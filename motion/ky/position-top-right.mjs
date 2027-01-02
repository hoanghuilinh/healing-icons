import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [13, 3.6667, 20.3333, 11], cham: ["c00", "c01", "c02", "c03", "c04", "c10", "c14", "c24", "c34", "c44", "c43"] };
export default {
  y: "Bóng bay bị kéo dây: ô ở góc trên phải bị lôi tuột xuống dọc mép phải, người kéo dài ra, đẩy chấm bên dưới nhích xuống, dây vừa thả là nó chao mình dâng lên, cụng bẹp trần ở góc, dội xuống rồi cụng nhẹ lần nữa và nằm yên",
  ...datO(960, H, {
    o: { ty: `110S -.8, 140L -.8, 290S 4.4, 335L 4.4, 480S -2.2, 520L -2.2, 625S .9, 735S -1.1, 765L -1.1, 890S 0`, tx: `140L 0, 290S -.6, 335L -.6, 410S -2.2, 500S .6, 625S -1, 735S 1.2, 765L 1.2, 890S 0`, r: "140L 0, 290S 5, 335L 5, 415S -13, 480S 0, 520L 0, 625S 7, 725S 0" },
    dang: { b: "140L 0, 290S -1.5, 335L -1.5, 430S 0, 480L 0, 515O 1.6, 530L 1.6, 625S -.3, 732L 0, 762O .8, 780L .8, 890S 0", l: "140L 0, 290S .8, 335L .8, 430S 0, 480L 0, 515O -.7, 530L -.7, 625S 0", r: "140L 0, 290S .8, 335L .8, 430S 0, 480L 0, 515O -.7, 530L -.7, 625S 0", k: "0L 0" },
  }),
};
