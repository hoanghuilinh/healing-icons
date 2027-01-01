import { doc } from "../ky-td/_td.mjs";
import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
export const TREN = { d: [5, 5], h: 225, L: 6, n: 5 }, DUOI = { ...TREN, d: [19, 19], h: 45 };
const RAD = Math.PI / 180;
/** Cặp góc quay quanh tâm khung như nắp chai. r: góc quay (thuận chiều kim đồng hồ), tien: ra xa tâm theo hướng chỉ đang xoay, m: mở cánh, c: ngọn rê (dương là rê ngược chiều quay thuận). Đều là dãy mốc. */
export const vanNap = (ten, hinh, { r, tien, m, c }, dur) => {
  const [R, T, M, C] = [["r", r], ["tx", tien], ["r", m], ["r", c]].map(([k, v]) => doc(k, v, dur)), D = Math.hypot(hinh.d[0] - 12, hinh.d[1] - 12), h = hinh.h;
  return nhipGoc(ten, hinh, {
    x: (t) => (D + T(t)) * Math.cos((h + R(t)) * RAD) - D * Math.cos(h * RAD), y: (t) => (D + T(t)) * Math.sin((h + R(t)) * RAD) - D * Math.sin(h * RAD),
    ma: (t) => M(t) + R(t), mb: (t) => M(t) - R(t), ca: (t) => -C(t), cb: C,
  }, dur);
};
const DUR = 840, N = {
  r: "220S 24, 275L 24, 395O -7, 560S 2, 740G 0",
  tien: "220S -3, 275L -3, 390O 3.6, 450L 3.6, 640G -.4, 790G 0",
  m: "220S 5, 275L 5, 375S -13, 530S 6, 730G 0",
  c: "110S 15, 220S -3, 275L -3, 335S -22, 440S 9, 560S -4, 710G 0",
};
export default {
  y: "Như nắp chai vặn lò xo: hai góc ấn vào giữa, cùng xoay quanh tâm cho căng, khựng một nhịp rồi nắp bật xoay ngược lại và bung, hai góc văng ra hai đầu, ngọn cánh rê theo",
  spec: spec(DUR, { ...vanNap("t", TREN, N, DUR), ...vanNap("d", DUOI, N, DUR) }, { tron: true }),
  ve: veGoc([
    { ten: "d", hinh: DUOI, c: 2, to: "M19 12c-.552 0-1 .448-1 1v5h-5c-.552 0-1 .448-1 1s.448 1 1 1h6c.552 0 1-.448 1-1v-6c0-.552-.448-1-1-1Z" },
    { ten: "t", hinh: TREN, to: "M11 4H5c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1s1-.448 1-1v-5h5c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  ]),
};
