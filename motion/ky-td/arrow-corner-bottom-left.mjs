import goc, { gocTheo, HUONG } from "../ky/arrow-corner-bottom-left.mjs";
export default {
  y: "Sợi dây luồn qua góc: mũi trái kéo cả góc ngả sang trái, rồi mũi dưới giật mạnh xuống, dây tuột qua góc lôi mũi trái chạy vào, cả góc bị trì xuống rồi bật lại",
  spec: gocTheo(900, HUONG, {
    a: "170S 2.8, 200L 2.8, 430G -4.2, 485L -4.2, 685G .9, 870G 0",
    b: "180S -3, 210L -3, 415G 3.6, 485L 3.6, 680G -1, 870G 0",
    root: { r: "170S -5, 200L -5, 430G 7, 485L 7, 690G -2, 870G 0", tx: "170S -.9, 200L -.9, 430G .8, 485L .8, 690G -.1, 870G 0", ty: "170S -.4, 200L -.4, 415G .9, 485L .9, 680G -.4, 870G 0" },
  }),
  ve: goc.ve,
};
