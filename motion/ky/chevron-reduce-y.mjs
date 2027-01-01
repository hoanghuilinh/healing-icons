import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Hai hàm có bản lề tưởng tượng bên trái. ham(ten, hinh, { tien, x, m, ha }, dur): ha là góc há (độ, dương là mở về bên phải, tối đa 5,5, quá nữa dấu trên thành dấu kiểm).
export const TREN = { d: [12, 9.3333], h: 90, L: 6.6 }, DUOI = { ...TREN, d: [12, 14.6667], h: 270 };
/** m, ha viết cùng mốc giờ: "ms kiểu m ha". */
export const ham = (ten, hinh, { tien, x, goc }, dur) => {
  const k = hinh.h === 90 ? -1 : 1, P = goc.split(",").map((s) => s.trim().split(/\s+/)), canh = (d) => P.map(([t, m, ha]) => `${t} ${+(+m + d * k * ha).toFixed(2)}`).join(", ");
  return nhipGoc(ten, hinh, { tien, x, ma: canh(1), mb: canh(-1) }, dur);
};
const DUR = 880;
export default {
  y: "Như cái hàm: há to về một bên, hàm trên sập xuống, hàm dưới đớp lên theo, răng bè ra vì cắn chặt, nghiến qua nghiến lại một lượt rồi nhả",
  spec: spec(DUR, {
    ...ham("t", TREN, { tien: "180S -2.2, 200L -2.2, 300F .35, 335L .35, 425S .95, 480S .4, 540S .9, 700S -.3, 840S 0", x: "335L 0, 425S -1.6, 540S 1.5, 700S -.2, 840S 0", goc: "180S 0 5, 200L 0 5, 295F -4 0, 350O 10 0, 540L 9 0, 700S -4 0, 840S 0 0" }, DUR),
    ...ham("d", DUOI, { tien: "190S -2.2, 230L -2.2, 325F .35, 335L .35, 425S .95, 480S .4, 540S .9, 715S -.3, 850S 0", x: "335L 0, 425S 1.6, 540S -1.5, 715S .2, 850S 0", goc: "190S 0 5, 230L 0 5, 320F -4 0, 375O 10 0, 540L 9 0, 715S -4 0, 850S 0 0" }, DUR),
  }, { tron: true }),
  ve: veGoc([
    { ten: "t", hinh: TREN, to: "m15.96 3.96-3.96 3.96-3.96-3.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.6667 4.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z" },
    { ten: "d", hinh: DUOI, c: 2, to: "M12.7067 13.96c-.3907-.3907-1.024-.3907-1.4147 0l-4.6667 4.6667c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l3.96-3.96 3.96 3.96c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.6667-4.6667Z" },
  ]),
};
