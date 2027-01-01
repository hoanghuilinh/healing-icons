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
const DUR = 950;
export default {
  y: "Mũi tên rút lùi, hai cánh móc kéo vạch lùi theo, rồi đâm thủng: thân xé toạc vạch, hai nửa vạch văng bật ra hai phía lộn nửa vòng, rồi chập lại kẹp lấy thân mũi tên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "170S -3.4, 205L -3.4, 295F 1.4, 340O 2.2, 480L 2.2, 690S -.4, 850S 0", duoi: "170S -1, 215L -1, 315F .8, 400O 3.6, 490L 3.6, 710S -.5, 860S 0", cup: "205L 0, 290F 14, 370O -5, 580S 0",
    }),
    ...manhVang(
      { x: "62L 0, 172S -1.7, 300L -1.7, 420S 1.6, 455L 1.6, 640S 0", y: "242L 0, 362S -5.5, 455L -5.5, 640S .2, 710S -.3, 810S 0", r: "246L 0, 366L -88, 455L -104, 640S -187, 725S -177, 825S -180" },
      { x: "62L 0, 172S -1.7, 250L -1.7, 390S 2, 420L 2, 590S 0", y: "245L 0, 340O 3.1, 430L 3.1, 595S -.1, 665S .25, 775S 0", r: "242L 0, 350L 84, 430L 102, 595S 190, 680S 176, 790S 180" }),
  }, { tron: true }),
  ve: veXuyen(HINH, TEN, { vd: "M11 3.6667V12", vn: "M11 20.3333V16" }),
};
