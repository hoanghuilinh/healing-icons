import { spec } from "./_dung.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
import { veXuyen } from "./arrow-through-line-down.mjs";
export const HINH = { mui: [20.3333, 12], huong: [1, 0], dai: 17.3333, toi: 24, canh: (14 / 3) * Math.SQRT2 };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
const TEN = [
  "M16.3733 6.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.96 2.96H3c-.552 0-1 .448-1 1s.448 1 1 1H17.9187l-2.96 2.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147l-4.6667-4.6667Z",
  "M16.3733 6.6267C15.9827 6.236 15.3493 6.236 14.9587 6.6267 14.568 7.0173 14.568 7.6507 14.9587 8.0413L17.9187 11.0013H3C2.448 11.0013 2 11.4493 2 12.0013 2 12.5533 2.448 13.0013 3 13.0013H17.9187L14.9587 15.9613C14.568 16.352 14.568 16.9853 14.9587 17.376 15.1533 17.5707 15.4093 17.6693 15.6653 17.6693 15.9213 17.6693 16.1773 17.572 16.372 17.376L21.0387 12.7093C21.4293 12.3187 21.4293 11.6853 21.0387 11.2947L16.372 6.628 16.3733 6.6267Z",
];
/** Hai nửa vạch là hai mảnh văng: mỗi mảnh xoay quanh chính giữa nó; nửa trên (vd) và nửa dưới (vn) ghi mốc riêng. Xoay hết nửa vòng thì trùng hình cũ nên không phải quay ngược về. */
export const manhVang = (tren, duoi) => ({ vd: { o: "11 7.8333", deu: 180, tx: tren.x, ty: tren.y, r: tren.r }, vn: { o: "11 18.1667", deu: 180, tx: duoi.x, ty: duoi.y, r: duoi.r } });
const DUR = 900;
export default {
  y: "Mũi tên rút lùi, hai cánh móc kéo vạch lùi theo, rồi đâm thủng: thân xé toạc vạch, hai nửa vạch văng bật ra hai phía lộn nửa vòng, rồi chập lại kẹp lấy thân mũi tên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "125S -4.3, 160L -4.3, 250F 1.4, 295O 2.2, 435L 2.2, 645S -.4, 805S 0", duoi: "130S -1, 170L -1, 270F .8, 355O 3.6, 445L 3.6, 665S -.5, 815S 0", cup: "160L 0, 245F 14, 325O -5, 535S 0",
    }),
    ...manhVang(
      { x: "40L 0, 128S -2.6, 255L -2.6, 375S 1.6, 410L 1.6, 595S 0", y: "197L 0, 317S -5.5, 410L -5.5, 595S .2, 665S -.3, 765S 0", r: "201L 0, 321L -88, 410L -104, 595S -187, 680S -177, 780S -180" },
      { x: "40L 0, 128S -2.6, 205L -2.6, 345S 2, 375L 2, 545S 0", y: "200L 0, 295O 3.1, 385L 3.1, 550S -.1, 620S .25, 730S 0", r: "197L 0, 305L 84, 385L 102, 550S 190, 635S 176, 745S 180" }),
  }, { tron: true }),
  ve: veXuyen(HINH, TEN, { vd: "M11 3.6667V12", vn: "M11 20.3333V16" }),
};
