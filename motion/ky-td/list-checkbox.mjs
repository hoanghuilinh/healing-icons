import goc, { tangBang } from "../ky/list-checkbox.mjs";
const { spec } = tangBang(1060, {
  tich: { tx: "155S -.4, 345G -.3, 620L .3, 850S 0", ty: "155S -2.1, 175L -2.1, 310F 2.4, 330L 12, 625L 12, 626L 5, 780O -5.2, 800L -5.2, 940F .3, 1000S 0", r: "155S 10, 310F -4, 430O -19, 580S 13, 650S 10, 790S -9, 940S 0" },
  o: { ty: "308L 0, 415O 4.3, 575S 2, 625S 3.4, 790S -1, 940S 0", r: "308L 0, 430O -21, 585S 15, 760S -7, 900S 0" },
  d2: { ty: "380L 0, 510S 2.6, 670S -1.6, 830S .7, 960S 0" },
});
export default {
  y: "Nhảy lên tảng băng: dấu tích nhảy vọt khỏi hàng trên, khuỷu đáp lệch xuống nóc ô, ô như tảng băng trôi chìm sâu một góc, dấu tích chới với ngả theo bên này rồi bên kia, sóng làm dòng dưới dập dềnh, rồi dấu tích đạp ô bật bổng lên cao và rơi về hàng trên",
  spec, ve: goc.ve,
};
