import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Hai góc khung đối nhau qua đường chéo. moKhung(hinh, tre, { vao, ra, ngan, dai, t }, dur): góc áp vào giữa `vao`, hai cạnh ngắn bớt `ngan` thành cửa sổ nhỏ;
// rồi văng ra `ra`, cạnh a trước cạnh b 50 ms dài thêm `dai` gợi ra khung lớn (giữ khe hai góc rộng, kín quá là thành ô vuông); rồi cạnh thu lại. t = [nhỏ xong, bắt đầu bung, góc tới nơi, bắt đầu thu, thu xong]. them của hình phải từ `dai` trở lên.
export const TREN = { d: [19, 5], h: 315, L: 6, them: 10 }, DUOI = { ...TREN, d: [5, 19], h: 135 };
export const moKhung = (hinh, tre, { vao, ra, ngan, dai, t }, dur) => {
  const [t1, t2, t3, t4, t5] = t.map((v) => v + tre), canh = (s) => `${t1}S ${-ngan}, ${t2 + s}L ${-ngan}, ${t3 + 25 + s}S ${dai}, ${t4 + s}L ${dai}, ${t5 - 75 + s}S -.5, ${t5 + 40}G 0`;
  return nhipGoc(hinh.h === 315 ? "t" : "d", hinh, { tien: `${t1}S ${-vao}, ${t2}L ${-vao}, ${t3}S ${ra}, ${t4}L ${ra}, ${t5 - 60}S ${(-ra * 0.12).toFixed(2)}, ${t5 + 50}G 0`, la: canh(0), lb: canh(50) }, dur);
};
const DUR = 840, N = { vao: 4.7, ra: 3.3, ngan: 1.7, dai: 5.5, t: [185, 215, 420, 470, 715] };
export default {
  y: "Hai góc khép vào giữa thành một cửa sổ nhỏ, rồi phóng to: góc văng ra hai đầu, từng cạnh kéo dài bung thành khung lớn, xong các cạnh thu về góc",
  spec: spec(DUR, { ...moKhung(TREN, 0, N, DUR), ...moKhung(DUOI, 30, N, DUR) }, { tron: true }),
  ve: veGoc([
    { ten: "d", hinh: DUOI, c: 2, to: "M11 18h-5v-5c0-.552-.448-1-1-1s-1 .448-1 1v6c0 .552.448 1 1 1h6c.552 0 1-.448 1-1s-.448-1-1-1Z" },
    { ten: "t", hinh: TREN, to: "M19 4h-6c-.552 0-1 .448-1 1s.448 1 1 1h5v5c0 .552.448 1 1 1s1-.448 1-1V5c0-.552-.448-1-1-1Z" },
  ]),
};
