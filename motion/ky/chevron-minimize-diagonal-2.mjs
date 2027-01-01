import { doc } from "../ky-td/_td.mjs";
import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Hai góc đỉnh chụm vào giữa theo chéo xuống phải. Cánh a là cạnh đứng, cánh b là cạnh ngang.
// truotRay(ten, hinh, tre, { ngang, doc, ca, cb }, dur): mốc viết cho góc trên trái (dương là vào giữa), góc dưới phải tự đổi dấu; tre: góc này đi trễ. ca, cb âm: ngọn tụt lại khi góc trượt ngang (cạnh đứng) hay trượt dọc (cạnh ngang). Cạnh ngắn nên xoay cả cạnh, không chia đốt (đốt nằm ngang lộ mấu).
export const TREN = { d: [10.3333, 10.3333], h: 45, L: 6 }, DUOI = { ...TREN, d: [13.6667, 13.6667], h: 225 };
export const truotRay = (ten, hinh, tre, { ngang, doc: dung, ca, cb }, dur) => {
  const k = hinh.h === 45 ? 1 : -1, [X, Y, A, B] = [ngang, dung, ca, cb].map((v) => doc("tx", v, dur)), f = (F, s = 1) => (t) => s * F(t - tre);
  return nhipGoc(ten, hinh, { x: f(X, k), y: f(Y, k), ma: f(A), mb: f(B) }, dur);
};
const DUR = 860, N = {
  ngang: "180S -3.1, 205L -3.1, 335S 1.25, 365L 1.25, 500S .1, 650S -.2, 790S 0",
  doc: "180S -3.1, 365L -3.1, 495S .35, 540L .35, 690S -.25, 810S 0",
  ca: "80S 7, 180S 0, 205L 0, 270S -11, 345S 8, 450S -3, 560S 0",
  cb: "80S 7, 180S 0, 365L 0, 430S -11, 505S 8, 620S -3, 750S 0",
};
export default {
  y: "Như hai mảnh ghép trượt trên ray: hai góc dạt ra hai đầu, trượt ngang vào cho khớp cạnh đứng, khựng, rồi trượt dọc vào cho khớp cạnh ngang, cạnh nào vừa tới thì ngọn cạnh ấy vẩy một cái",
  spec: spec(DUR, { ...truotRay("t", TREN, 0, N, DUR), ...truotRay("d", DUOI, 30, N, DUR) }, { tron: true }),
  ve: veGoc([
    { ten: "d", hinh: DUOI, c: 2, to: "M19.6667 12.6667h-6c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1s1-.448 1-1v-5h5c.552 0 1-.448 1-1s-.448-1-1-1Z" },
    { ten: "t", hinh: TREN, to: "M10.3333 3.3333c-.552 0-1 .448-1 1v5H4.3333c-.552 0-1 .448-1 1s.448 1 1 1H10.3333c.552 0 1-.448 1-1V4.3333c0-.552-.448-1-1-1Z" },
  ]),
};
