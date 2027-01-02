import { danhChu, tre } from "../ky/grid-list.mjs";
// Đầu chữ gần như đứng tại chỗ, cả hàng lùi sang trái dưới nó: quãng lùi mỗi cú bằng khúc chữ vừa dài thêm.
const CHAY = "2L 0, 9S 2, 11L 2, 13O -.6, 16L -.6, 18O -3.2, 21L -3.2, 23O -5.6, 26L -5.6, 34F 1.5, 41S -.3, 47S 0", D = "1L 0, 8F .86, 11L .86, 13O .55, 16L .55, 18O .25, 21L .25, 23O 0";
const NGA = "3L 0, 8S 4, 11L 4, 13O -7, 16S 0, 18O -7, 21S 0, 23O -8, 26S 0, 31S 9, 36O -7, 45S 0", hang = (k, y) => ({ tx: tre(k, CHAY), r: tre(k, NGA), o: `6.6667 ${y}` });
export default {
  y: "Máy chữ chạy bàn trượt: mỗi cú gõ cả hàng giật lùi sang trái một nấc, hai dòng dài thêm một khúc, hết hàng thì ô đã thò hẳn ra ngoài, bàn trượt quạt phắt về đánh keng, hàng dưới gõ tiếp",
  ...danhChu(1050, { a: hang(0, 9.6667), b: hang(14, 20.3333), l: [0, 0, 14, 14].map((k, i) => ({ up: "", d: tre(k, D), tx: tre(k, CHAY) })).map(({ up, ...m }) => m) }),
};
