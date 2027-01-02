import { CHEO } from "./arrow-down-to-line.mjs";
import { hopTen, veHopTen } from "./square-arrow-down.mjs";
export const HINH = { mui: [8.3333, 15.6667], huong: [-CHEO, CHEO], dai: 10.3709, toi: 13, canh: 4.6667 };
export const DUO = "M16.3733 9.0401 10.7467 14.6667H12.9987C13.5507 14.6667 13.9987 15.1147 13.9987 15.6667 13.9987 16.2187 13.5507 16.6667 12.9987 16.6667H8.332C7.78 16.6667 7.332 16.2187 7.332 15.6667V11C7.332 10.448 7.78 10 8.332 10 8.884 10 9.332 10.448 9.332 11V13.252L14.9587 7.6254C15.3493 7.2347 15.9827 7.2347 16.3733 7.6254 16.764 8.016 16.764 8.6494 16.3733 9.0401Z";
export default {
  y: "Ổ khoá số: mũi tên rút vào giữa như chốt khoá mở, hộp nhích ngược một chút rồi lăn phắt một phần tư vòng sang trái, mũi vẫn giữ hướng, vừa tới nấc thì mũi phóng cắm vào góc đánh cạch, cả hộp giật theo rồi đứng yên",
  // Hộp vuông đều bốn cạnh: quay 90 độ là trùng hình cũ nên dừng luôn ở -90.
  spec: hopTen(950, HINH, {
    hop: { o: "12 12", deu: 90, r: "9S 8, 12L 8, 27S -94, 31S -90", tx: "27L 0, 31O -1.3, 37L -1.3, 49S .2, 55S 0", ty: "27L 0, 31O 1.3, 37L 1.3, 49S -.2, 55S 0" },
    ten: { mui: "9S -2.8, 24L -2.8, 30F 3.4, 37L 3.4, 49S -.3, 55S 0", duoi: "9S .4, 24L .4, 27F .4, 32O 3.2, 37L 3.2, 49S -.3, 55S 0", cup: "9S 4, 24L 4, 30F 0, 32O -6, 42S 0" },
  }),
  ve: veHopTen(HINH, DUO),
};
