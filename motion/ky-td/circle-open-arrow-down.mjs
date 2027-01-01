import goc, { doi } from "../ky/circle-open-arrow-down.mjs";
export default {
  y: "Như thả gầu xuống giếng: mũi tên được cuốn lên sát đỉnh, rồi rơi thẳng, dây tuôn ào làm đầu kia của vòng chạy tụt quá nửa vòng, hết dây thì giật phựt lôi cả vòng rơi theo ra dưới khung, rồi vòng nảy về và cuốn dây lại",
  spec: doi(1080, {
    ten: {
      mui: "180S -5, 200L -5, 525S 5.5, 545L 5.5, 800S -.7, 980G 0",
      xoe: "180S 5, 200L 5, 390S -6, 500S 6, 540L 6, 800S 0, 980G 0",
    },
    vong: {
      he: "1L 0", he2: "180S -4, 210L -4, 475S 92, 530L 92, 820S -3, 980G 0",
      dat: "345L 0, 510S 3.9, 545L 3.9, 800S -.5, 980G 0",
      doc: "345L 0, 510S -.06, 545L -.06, 800S .02, 980G 0",
      ngang: "345L 0, 510S .05, 545L .05, 800S -.015, 980G 0",
    },
  }),
  ve: goc.ve,
};
