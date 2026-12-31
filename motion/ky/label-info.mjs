import { spec, mang, khoet, den } from "./_dung.mjs";
import { nhanTheo, veNhan } from "./label-3-check.mjs";
import { nhanTreo } from "./label-minus.mjs";
const H = nhanTreo(-1.3333), YEN = "M17.6277 9.0149C17.5412 8.4004 17.255 7.8284 16.7893 7.4072L11.5613 2.6777C11.0533 2.2177 10.28 2.2177 9.772 2.6777L4.544 7.4072C3.9853 7.9124 3.6667 8.6312 3.6667 9.3844V19C3.6667 20.4733 4.86 21.6667 6.3334 21.6667H10.229";
const DIA = "M17.3333 12C14.3919 12 12 14.3925 12 17.3333C12 20.2741 14.3919 22.6667 17.3333 22.6667C20.2748 22.6667 22.6667 20.2741 22.6667 17.3333C22.6667 14.3925 20.2748 12 17.3333 12Z", VANH = "M17.3333 12C14.3919 12 12 14.3925 12 17.3333C12 20.2741 14.3919 22.6667 17.3333 22.6667C20.2748 22.6667 22.6667 20.2741 22.6667 17.3333C22.6667 14.3925 20.2748 12 17.3333 12";
const THAN = "M18.3333 20C18.3333 20.5521 17.8855 21 17.3333 21C16.7812 21 16.3333 20.5521 16.3333 20V18C16.3333 17.4479 16.7812 17 17.3333 17C17.8855 17 18.3333 17.4479 18.3333 18V20Z", CHAM = "M17.3333 16C16.6891 16 16.1667 15.4776 16.1667 14.8333C16.1667 14.1891 16.6891 13.6667 17.3333 13.6667C17.9776 13.6667 18.5 14.1889 18.5 14.8333C18.5 15.4777 17.9776 16 17.3333 16Z";
/** Chữ i nhún trong đĩa hất đĩa nảy lên hích nhãn, bản trong khung và bản tự do dùng chung. */
export const nhunI = (dur, nhan, dia, than, cham) => nhanTheo(dur, H, { quay: H.tam, nhan, bp: { dia: { o: "17.3333 17.3333", ...dia }, than: { o: "17.3333 21", up: "dia", ...than }, cham: { o: "17.3333 14.8333", up: "dia", ...cham } }, dau: [["dia", VANH]], nghi: [[17.6277, 9.0149], [10.229, 21.6667]], khe: 3 });
const DUR = 900;
export default {
  y: "Chữ i nhún xuống trong đĩa rồi bật thẳng dậy, chấm nảy lên, cả đĩa đạp vào sườn tấm nhãn mà nhảy lên, nhãn văng ngược sang bên kia đu quanh lỗ xỏ dây, đĩa rơi xuống chỗ cũ làm chữ i lún một cái, nhãn đu về rồi đứng yên",
  spec: spec(DUR, nhunI(DUR,
    { r: "150O -2, 215L -2, 385O 14, 425L 14, 590G -5, 730G 1.6, 840G 0" },
    { ty: "150O .8, 175L .8, 330O -2.2, 385L -2.2, 520F .3, 575O .7, 730G 0", tx: "150O -.3, 175L -.3, 330O .95, 385L .95, 520F 0", r: "150O -5, 175L -5, 330O 14, 385L 14, 520F 0" },
    { sy: "150O .62, 175L .62, 300O 1.12, 420G 1, 510L 1, 580O .7, 740G 1" },
    { ty: "150O 1.5, 175L 1.5, 310O -.95, 400L -.95, 510F .1, 580O 1.2, 740G -.15, 840G 0" },
  ), { tron: true }),
  ve: veNhan(H, { yen: YEN, ho: () => den("dia", DIA, 'stroke="#000" stroke-width="4"'), lo: H.lo }, (c) => khoet(den("than", THAN) + den("cham", CHAM), mang("dia", DIA, c), "t")),
};
