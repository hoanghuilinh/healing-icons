import { spec } from "./_dung.mjs";
import { veRoiGoc } from "./arrow-from-corner-bottom-left.mjs";
import { VE as TRON } from "./arrow-from-corner-up-right.mjs";
import { hinhVao, tenVaoGoc } from "./arrow-to-corner-bottom-left.mjs";
export const HINH = hinhVao(1, -1);
export const VE = {
  nen: TRON.nen,
  ten: [
    "M13.6667 9.3333H6.32c-.552 0-1 .448-1 1s.448 1 1 1h4.9333L2.96 19.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l8.2933-8.2933v4.9333c0 .552.448 1 1 1s1-.448 1-1V10.3333c0-.552-.448-1-1-1Z",
    "M13.6667 9.3333H6.32C5.768 9.3333 5.32 9.7813 5.32 10.3333 5.32 10.8853 5.768 11.3333 6.32 11.3333H11.2533L2.96 19.6267C2.5693 20.0173 2.5693 20.6507 2.96 21.0413 3.1547 21.236 3.4107 21.3347 3.6667 21.3347 3.9227 21.3347 4.1787 21.2373 4.3733 21.0413L12.6667 12.748V17.6813C12.6667 18.2333 13.1147 18.6813 13.6667 18.6813 14.2187 18.6813 14.6667 18.2333 14.6667 17.6813V10.3333C14.6667 9.7813 14.2187 9.3333 13.6667 9.3333Z",
  ],
};
const DUR = 950;
export default {
  y: "Mũi tên lùi lại rồi bắn lên đụng cạnh trên, nẩy chéo sang đụng cạnh phải như bi lăn giữa hai thành bàn, cạnh nào bị đụng thì bật ra, rồi mũi tên dội về nằm gọn trong góc",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: {
      x: "110S -.8, 120L -.8, 235F -.8, 365L 3.75, 510O -.9, 690S .3, 850S 0", y: "110S .8, 120L .8, 235F -3.75, 365L .7, 510O .7, 690S -.3, 850S 0",
      nghieng: "110S 0, 235F -11, 365S 11, 540S -3, 720S 0", duoi: "110S .6, 130L .6, 220F -1.2, 265O 1.4, 340S -.6, 400O 1.6, 560S -.3, 740S 0", cup: "120L 0, 225F 5, 290O -5, 355S 4, 430O -4, 600S 0",
    },
    goc: { ngangKhep: "240L 0, 295O -9, 405S 4, 510S -1.5, 620S 0", di: "110S -1, 130L -1, 215S 0", docKhep: "370L 0, 425O -9, 545S 4, 660S -1.5, 780S 0", y: "240L 0, 290O -.5, 400S 0", x: "370L 0, 420O .5, 540S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
