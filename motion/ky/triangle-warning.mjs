import { spec, net, mang, khoet, den } from "./_dung.mjs";
const BIEN = "M10.1839 4.6533L2.9506 17.1867C2.1439 18.5865 3.1519 20.3333 4.7666 20.3333H19.2333C20.848 20.3333 21.856 18.5865 21.0493 17.1867L13.816 4.6533C13.0093 3.2666 10.9906 3.2666 10.1839 4.6533Z";
const BIENT = "M21.9152 16.6868L14.6801 4.1509C14.1203 3.1879 13.1183 2.6139 11.9998 2.6139C10.8812 2.6139 9.8794 3.1881 9.3194 4.1509C9.3187 4.1515 9.3187 4.153 9.318 4.1536L2.0836 16.6875C1.5244 17.6581 1.5244 18.8171 2.085 19.7864C2.6448 20.7552 3.6475 21.3333 4.7666 21.3333H19.2327C20.3519 21.3333 21.3544 20.7552 21.9143 19.7864C22.4748 18.8169 22.4751 17.6581 21.9152 16.6868Z";
const GACH = "M12 9V13", GACHT = "M12 14C11.4479 14 11 13.5521 11 13V9C11 8.4479 11.4479 8 12 8C12.5521 8 13 8.4479 13 9V13C13 13.5521 12.5521 14 12 14Z", CHAM = "M12 18C11.264 18 10.6667 17.4 10.6667 16.6667C10.6667 15.9333 11.264 15.3333 12 15.3333C12.736 15.3333 13.3333 15.9335 13.3333 16.6667C13.3333 17.3999 12.736 18 12 18Z";
// Biển đứng trên hai góc đáy: ngả trái thì tựa góc trái (root), ngả phải thì tựa góc phải (bien), nên không lún qua mặt đất.
export default {
  y: "Biển cảnh báo chao nhẹ sang trái rồi ngả mạnh sang phải tựa một góc đáy, sập phẳng xuống và dấu than gõ mạnh, chao lại một cái nhỏ rồi yên",
  spec: spec(880, {
    root: { o: "4.8 21.3333", r: "140S -4.5, 220F 0, 510L 0, 610O -3, 710F 0", sy: "505L 1, 550O .95, 700G 1" },
    bien: { o: "19.2 21.3333", r: "220L 0, 330S 11.8, 410L 13, 510F 0" },
    gach: { o: "12 14", up: "bien", ty: "220L 0, 380O -.8, 430L -.8, 535F .16, 580L .16, 740G 0", sx: "500L 1, 545F 1.18, 720G 1" },
    cham: { o: "12 18", up: "bien", ty: "525L 0, 575O .2, 740G 0" },
  }),
  ve: {
    outline: net("bien", BIEN) + net("gach", GACH, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("bien", BIEN, 2, 'opacity=".3"') + net("bien", BIEN) + net("gach", GACH) + mang("cham", CHAM),
    fill: khoet(den("gach", GACHT) + den("cham", CHAM), mang("bien", BIENT)),
    "fill-duo": mang("bien", BIENT, 2, 'opacity=".4"') + mang("gach", GACHT) + mang("cham", CHAM),
  },
};
