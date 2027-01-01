import { spec } from "./_dung.mjs";
import { veKhung } from "./hexagon-user.mjs";
import { THAN, THANT, o } from "./square-user-plus.mjs";
const VIEN = "M17.6667 3.6673H6.3333C4.86 3.6673 3.6667 4.8607 3.6667 6.334V17.6673C3.6667 19.1407 4.86 20.334 6.3333 20.334H17.6667C19.14 20.334 20.3333 19.1407 20.3333 17.6673V6.334C20.3333 4.8607 19.14 3.6673 17.6667 3.6673Z";
const VANH = "M17.6667 21.3333H6.3333C4.3107 21.3333 2.6667 19.6893 2.6667 17.6667V6.3333C2.6667 4.3107 4.3107 2.6667 6.3333 2.6667H17.6667C19.6893 2.6667 21.3333 4.3107 21.3333 6.3333V17.6667C21.3333 19.6893 19.6893 21.3333 17.6667 21.3333ZM6.3333 4.6667C5.4147 4.6667 4.6667 5.4147 4.6667 6.3333V17.6667C4.6667 18.5853 5.4147 19.3333 6.3333 19.3333H17.6667C18.5853 19.3333 19.3333 18.5853 19.3333 17.6667V6.3333C19.3333 5.4147 18.5853 4.6667 17.6667 4.6667H6.3333Z";
const hinh = veKhung({
  vien: VIEN, vanh: VANH, dia: o(9.3333), than: THAN, thanT: THANT,
  dau: "M12 12.334C13.2892 12.334 14.3333 11.2893 14.3333 10.0007C14.3333 8.712 13.2892 7.6673 12 7.6673C10.7108 7.6673 9.6667 8.712 9.6667 10.0007C9.6667 11.2893 10.7108 12.334 12 12.334Z",
  dauT: "M11.9975 13.334a3 3 0 1 0 0-6a3 3 0 1 0 0 6",
});
// Vai nghiêng: bản nét thì xoay ("vai") cho nét dày đều, bản tô thì xô quanh cạnh đáy ("than").
const xoay = (h) => h.replaceAll('data-part="than"', 'data-part="vai"');
export default {
  y: "Khung ảnh tuột một bên đinh, sập nghiêng quanh góc trên phải còn treo, người trong ảnh trượt chân về phía thấp mà vẫn cố đứng thẳng giữ thăng bằng, rồi khung được nâng chỉnh ngay ngắn, người lảo đảo theo rồi đứng yên",
  // Người đi theo khung rồi mới cộng phần giữ thăng bằng (nghiêng ngược với khung); chân cắt ở viền khung.
  spec: spec(900, {
    vong: { o: "19.4 4.6", r: "100O 2.2, 120L 2.2, 275F -10.5, 340O -8.6, 405G -10, 560S 3, 700G -.7, 820G 0" },
    than: { o: "12 21.3333", up: "vong", tx: "140L 0, 310S -1.2, 420L -1.2, 590S .5, 730G 0", k: "140L 0, 310S -14, 420L -14, 600S 7, 740G -1.5, 850G 0" },
    vai: { o: "12 21.3333", up: "vong", tx: "140L 0, 310S -1.2, 420L -1.2, 590S .5, 730G 0", r: "140L 0, 310S 13, 420L 13, 600S -7, 740G 1.5, 850G 0" },
    dau: { o: "12 10", up: "vong", tx: "140L 0, 325S 1.8, 425L 1.8, 615S -1.5, 755G .3, 860G 0" },
  }, { tron: true }),
  ve: { ...hinh, outline: xoay(hinh.outline), "outline-duo": xoay(hinh["outline-duo"]) },
};
