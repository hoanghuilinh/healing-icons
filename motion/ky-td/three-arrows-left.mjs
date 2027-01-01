import goc, { CAC, doiTen } from "../ky/three-arrows-left.mjs";
export default {
  y: "Đàn chim lạc hàng: con đầu đàn quạt cánh vọt hẳn ra trước, con trên lượn vồng cao lên trời rồi sà vào sau lưng nó, con út ở dưới tụt lại, vòng thấp xuống quạt gấp hai nhịp lao lên ngang hàng, ba con vào đội hình chữ V rộng, lượn một nhịp rồi dãn hàng về chỗ",
  spec: doiTen(1000, CAC, {
    g: { mui: "130S -1.7, 155L -1.7, 370G 5.4, 600S 6, 860S -.4, 965S 0", duoi: "130S -1.4, 170L -1.4, 400G 5, 615S 6, 870S -.3, 970S 0", cup: "130S -6, 275S 19, 430S -8, 570S 10, 770S 0" },
    t: { mui: "165S -1.6, 200L -1.6, 440G 4.8, 610S 5.4, 870S -.3, 970S 0", duoi: "165S -1.6, 212L -1.6, 455G 4.8, 620S 5.4, 870S -.3, 970S 0", cup: "165S -6, 315S 19, 480S -9, 620S 10, 810S 0", lech: "130S -.15, 330S 4.2, 540S 1.2, 680S 1.9, 890S 0" },
    d: { mui: "185S -2.6, 215L -2.6, 340G 2.2, 395S 2.8, 590G 9.3, 650S 9.5, 940S 0", duoi: "185S -2.6, 226L -2.6, 355G 2, 410S 2.7, 605G 9.3, 655S 9.5, 940S 0", cup: "185S -6, 290S 15, 385S -10, 500S 15, 630S -8, 800S 0", lech: "165S .1, 300S -3.6, 400S -1.8, 500S -3.4, 655S -1.2, 890S 0" },
  }),
  ve: goc.ve,
};
