import { spec } from "./_td.mjs";
import goc from "../ky/archive-content.mjs";
export default {
  y: "Khay thụp xuống, hai dòng chữ thụt ngắn, rồi tờ giấy bị giật khỏi khay từng nấc, khay ngả ngược chiều theo mỗi cú giật: nấc đầu ngả trái dòng trên chạy ra, nấc sau ngả phải lên cao dòng dưới chạy ra; giấy rơi thẳng về, khay lún bẹp, miệng võng sâu",
  spec: spec(1060, {
    khay: { o: "12 21.3333", ty: "160O .5, 200L .5, 330O 0", r: "200L 0, 345O 2.5, 375L 2.5, 530O -3, 565L -3, 685F 0", sy: "160O .88, 200L .88, 330O 1.03, 480G 1, 680L 1, 745O .81, 870G 1.04, 980G 1", sx: "160O 1.02, 330O 1, 680L 1, 745O 1.05, 870G .99, 980G 1" },
    mieng: { o: "12 15", up: "khay", ty: "160O .5, 200L .5, 330O -.7, 570L -.7, 685F .4, 755O 1.1, 890G -.3, 1000G 0" },
    giay: { o: "12 13.6667", ty: "160O 1.7, 200L 1.7, 345O -3, 375L -3, 520O -5.3, 565L -5.3, 685F 0, 745O 1.4, 870G -.4, 980G 0", tx: "160G 0, 345O 0, 375L 0, 530O .25, 565L .25, 685F 0", r: "200L 0, 345O -6, 375L -6, 530O 7, 565L 7, 675F 0", sx: "160O 1.02, 330O 1, 685L 1, 745O 1.05, 870G .99, 980G 1" },
    d1: { o: "7.6667 7", up: "giay", d: "160S .6, 210L .6, 365G 0" },
    d2: { o: "7.6667 10.3333", up: "giay", d: "160S .75, 380L .75, 530G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
