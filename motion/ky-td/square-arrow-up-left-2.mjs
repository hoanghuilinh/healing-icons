import { phut } from "../ky/square-arrow-up-left-2.mjs";
export default {
  y: "Khung là ống nước cuộn vòng: đầu ống bên phải nuốt một ngụm to, ống phồng căng ra ngoài khung lần lượt ở vách phải, nóc, vách trái rồi đáy, mũi tên bị hút thụt lại, ngụm nước tới khúc cuộn góc dưới phải thì phụt, mũi tên vọt lên góc trên trái lôi cả khung bay theo",
  ...phut(1080, {
    luc: [110, 195, 280, 365], rong: 90, cao: 3,
  }, {
    tx: "200S 0, 435S 1, 488L 1, 610O -5.6, 665L -5.6, 850G .5, 980S 0", ty: "435S .9, 488L .9, 610O -5.9, 665L -5.9, 850G .7, 980S 0",
  }, {
    mui: "245L 0, 425S -3.3, 445L -3.3, 505F 2.6, 555O 3.2, 655L 3.1, 850G -.7, 990S 0", cup: "245L 0, 425S -8, 445L -8, 500S 10, 590S -3, 740S 0",
  }),
};
