import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Hai góc đỉnh chụm vào giữa. rutThuoc(ten, hinh, tre, { keo, dai, rut, giat, t }, dur): góc bị kéo ra `keo`, hai cạnh dài thêm `dai` như thước dây kéo căng;
// thả ra thì cạnh a rồi cạnh b (trễ 65 ms) rút tọt vào đỉnh còn L - rut, chạm đáy thì ngọn vẩy ra, góc giật vào giữa `giat`; rồi cạnh ló ra lại. t = [căng xong, thả, rút xong, về xong]. them của hình phải từ `dai` trở lên.
export const TREN = { d: [13.6667, 10.3333], h: 135, L: 6, them: 2.2 }, DUOI = { ...TREN, d: [10.3333, 13.6667], h: 315 };
export const rutThuoc = (ten, hinh, tre, { keo, dai, rut, giat, t }, dur) => {
  const [t1, t2, t3, t4] = t.map((v) => v + tre), canh = (s) => `${t1}S ${dai}, ${t2 + s}L ${dai}, ${t3 + s}S ${-rut}, ${t3 + 50 + s}L ${-rut}, ${t4 - 120 + s * 0.6}S .6, ${t4 + 40}G 0`, vay = (s) => `${t3 - 30 + s}L 0, ${t3 + 45 + s}S 11, ${t3 + 170 + s}S -5, ${t4 - 30 + s}G 0`;
  return nhipGoc(ten, hinh, { tien: `${t1}S ${-keo}, ${t2 + 25}L ${-keo}, ${t3 + 25}S ${giat}, ${t3 + 75}L ${giat}, ${t4 - 100}S -.35, ${t4 + 30}G 0`, la: canh(0), lb: canh(65), ma: vay(0), mb: vay(65) }, dur);
};
const DUR = 840, N = { keo: 2, dai: 1.75, rut: 2.4, giat: 0.2, t: [180, 200, 335, 740] };
export default {
  y: "Như thước dây: hai góc bị kéo căng ra hai đầu cho cạnh dài hết cỡ, thả tay thì từng cạnh rút tọt vào đỉnh, ngọn vẩy một cái, góc giật khít vào giữa, rồi cạnh ló ra lại",
  spec: spec(DUR, { ...rutThuoc("t", TREN, 0, N, DUR), ...rutThuoc("d", DUOI, 30, N, DUR) }, { tron: true }),
  ve: veGoc([
    { ten: "t", hinh: TREN, to: "M19.6667 9.3333h-5V4.3333c0-.552-.448-1-1-1s-1 .448-1 1V10.3333c0 .552.448 1 1 1h6c.552 0 1-.448 1-1s-.448-1-1-1Z" },
    { ten: "d", hinh: DUOI, c: 2, to: "M10.3333 12.6667H4.3333c-.552 0-1 .448-1 1s.448 1 1 1h5v5c0 .552.448 1 1 1s1-.448 1-1v-6c0-.552-.448-1-1-1Z" },
  ]),
};
