import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Hai mỏ chim. Mốc dương là tới trước (vào giữa). Khe hai mỏ lúc nghỉ 3,33: bên bị mổ phải bắt đầu lùi khi khe còn khoảng 2, nếu không ở 16 px hai đỉnh dính thành hoa thị.
export const TRAI = { d: [9.3333, 12], h: 0, L: 6.6 }, PHAI = { ...TRAI, d: [14.6667, 12], h: 180 };
const DUR = 880;
export default {
  y: "Hai mỏ chim mổ qua mổ lại: mỏ trái há ra ngả về sau rồi khép nhọn mổ tới, mỏ phải bị hất lùi, liền khép mỏ mổ trả một cái đẩy mỏ trái bật ngược, rồi cả hai về chỗ",
  spec: spec(DUR, {
    ...nhipGoc("t", TRAI, { tien: "150S -2.5, 170L -2.5, 285G 2.1, 387L 2.1, 522S -2.9, 715G .3, 840G 0", m: "150S 9, 170L 9, 280S -14, 387L -12, 510S 12, 720G -4, 850G 0" }, DUR),
    ...nhipGoc("p", PHAI, { tien: "207L 0, 325S -3, 345L -3, 485S 1.9, 540L 1.9, 720G -.3, 850G 0", m: "210L 0, 320S 12, 345L 12, 475S -14, 540L -12, 720G 3, 850G 0" }, DUR),
  }, { tron: true }),
  ve: veGoc([
    { ten: "p", hinh: PHAI, c: 2, to: "M20.04 6.6267c-.3907-.3907-1.024-.3907-1.4147 0l-4.6667 4.6667c-.3907.3907-.3907 1.024 0 1.4147l4.6667 4.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.96-3.96 3.96-3.96c.3907-.3907.3907-1.024 0-1.4147Z" },
    { ten: "t", hinh: TRAI, to: "M5.3733 6.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.96 3.96-3.96 3.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147l-4.6667-4.6667Z" },
  ]),
};
