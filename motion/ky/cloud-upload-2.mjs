import { spec } from "./_dung.mjs";
import { nhe } from "./download-2.mjs";
import { hinhMay, mayMem, tenMay, veMayTen } from "./cloud-download-2.mjs";
const H = hinhMay(2, 18.6667), T = { chop: [12, 11], canh: [[9, 14], [15, 14]], duoi: [12, 23] };
/** Mây như bóng bay trên cuống là thân tên. may: mốc của mây; ten: mốc mũi tên; chao: cả hai nghiêng quanh chân cuống. */
export const bong = (dur, may, ten, chao) => spec(dur, { root: { o: "12 23", ...chao }, ...nhe({ ...mayMem(dur, H, may), ...tenMay(dur, T, ten) }) }, { tron: true });
export default {
  y: "Mây là quả bóng bay, mũi tên là cuống: mũi tên lún xuống cho mây xệ hai bên, rồi vươn dài thúc tới nóc mây, nóc mây vọt lên trước, hai bên mây bị kéo bổng theo sau, cả quả bóng mây chao nghiêng qua lại trên cuống rồi đậu yên",
  spec: bong(940, {
    T: { y: "165S 1.5, 210L 1.5, 336L 1.2, 430O -1.8, 500L -1.8, 690S .3, 830S 0" },
    L: { x: "165S -.4, 250L -.4, 400S 1, 500L .9, 700S 0", y: "165S .9, 210L .9, 345S 1.4, 490S -2.2, 690S .5, 850S 0" },
    R: { x: "165S .4, 250L .4, 400S -1.1, 500L -1, 700S 0", y: "165S .9, 210L .9, 345S 1.4, 530S -2.4, 710S .5, 850S 0" },
  }, {
    mui: "165S -2.4, 210L -2.4, 336F 4.55, 430O 6.7, 475L 6.6, 690S -.5, 840S 0", duoi: "1L .15, 937L .15, 938L 0", cup: "210L 0, 290S 8, 400O -5, 520S 0",
  }, { r: "320L 0, 450S -4, 610S 4.5, 770S -1.5, 880S 0" }),
  ve: veMayTen(H, T, {
    vien: "M16 18.333h.667a5 5 0 0 0 5-5c0-2.314-1.58-4.242-3.715-4.812C17.704 5.436 15.149 3 12 3a6 6 0 0 0-6 6c0 .467.065.915.165 1.35a3.99 3.99 0 0 0-3.832 3.983 4 4 0 0 0 4 4H8",
    nen: "M12 3C15.1493 3 17.704 5.436 17.952 8.5213 20.0867 9.0907 21.6667 11.0187 21.6667 13.3333 21.6667 16.0947 19.428 18.3333 16.6667 18.3333H16V18.6667H8V18.3333H6.3333C4.124 18.3333 2.3333 16.5427 2.3333 14.3333 2.3333 12.1827 4.036 10.44 6.1653 10.3507 6.0653 9.9147 6 9.4667 6 9 6 5.6867 8.6867 3 12 3Z",
    khoi: "M18.8613 7.7694C18.272 4.4854 15.38 2 12 2 8.14 2 5 5.14 5 9 5 9.1707 5.0067 9.344 5.0227 9.52 2.884 10.0947 1.3333 12.0333 1.3333 14.3333 1.3333 17.0907 3.576 19.3333 6.3333 19.3333H16.6667C19.9747 19.3333 22.6667 16.6413 22.6667 13.3333 22.6667 10.8613 21.1333 8.6627 18.8613 7.7694Z",
  }),
};
