import { spec } from "./_td.mjs";
import goc, { DUOI, moKhung, TREN } from "../ky/chevron-maximize-diagonal.mjs";
const DUR = 940, N = { vao: 4.7, ra: 9, ngan: 1.7, dai: 13, t: [195, 225, 450, 540, 810] };
export default {
  y: "Hai góc khép vào giữa thành một cửa sổ nhỏ, rồi phóng to hết cỡ: góc văng hẳn ra ngoài khung, từng cạnh kéo dài thành khung lớn, xong các cạnh thu về góc",
  spec: spec(DUR, { ...moKhung(TREN, 0, N, DUR), ...moKhung(DUOI, 30, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
