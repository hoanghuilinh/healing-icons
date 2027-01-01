import goc, { bayVao } from "../ky/folder-import-2.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên lùi hẳn ra ngoài góc lấy đà, lượn vòng ngóc đầu lên rồi chụm cánh lao vào giữa bìa, bìa nhích tới há rộng miệng đón rồi ngậm phập lại, bị đà hất trượt lùi và ngả ra sau, góc đáy khuyết khép kín sau đuôi nó, rồi bìa đổ về trả mũi tên ra góc",
  spec: bayVao(DUR, {
    ten: {
      mui: "185S -3.3, 215L -3.3, 425S 7.9, 500O 11.2, 575L 11.2, 830G -.7, 980S 0", duoi: "185S -3.1, 215L -3.1, 430S 8, 505O 11.3, 575L 11.3, 820G -.7, 985S 0",
      lech: "60L 0, 185S -1.2, 215L -1.2, 385S 4.5, 500S 6.1, 575L 6.1, 820S -.3, 960S 0", cup: "185L 0, 315S 4, 355L 4, 425S 11, 595L 11, 665S 4, 790S 0", nghieng: "60L 0, 185S 8, 215L 8, 310S 38, 425S 0, 575L 0, 690S 16, 830S -2, 960S 0",
    },
    than: { o: "3 21.3333", tx: "200L 0, 330S .7, 412L .7, 500O -3.4, 575L -3.4, 760G .8, 920S 0", r: "412L 0, 505O -5, 570L -5, 750G 1.5, 900S 0", sx: "412L 1, 480O .95, 560L .96, 740G 1.02, 900S 1" },
    lung: { ty: "130L 0, 330S -2.6, 395L -2.6, 465F .3, 580S 0" }, truoc: { ty: "130L 0, 330S .4, 395L .4, 465F -.2, 580S 0" },
    khep: [320, 365, 610, 665],
    goc: "326L 0, 363S 9, 622L 9, 664S 0",
  }),
  ve: goc.ve,
};
