import { spec } from "./_dung.mjs";
import { bepMui, DON, ghiGon, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Khuân vật nặng lên bậc: chỉ viết độ cao của hai góc đáy, góc nghiêng và độ dời tự suy ra nên góc đang chống luôn đứng yên.
// khuan(D, { trai, phai, sau, xoe, mui, quang }): trai, phai là độ cao góc đáy trái, phải (âm là lên); chênh nhau tối đa 3 (13 độ).
export const T = hinhTam(180, DON), RONG = 13.4;
export const khuan = (D, { trai, phai, sau = "0L 0", xoe = "0L 0", mui = "0L 0", quang }) => {
  const a = hamMoc(trai, D), b = hamMoc(phai, D), [s, x, m] = [sau, xoe, mui].map((v) => hamMoc(v, D));
  return spec(D, tamGiac(D, T, "t", { o: "12 16.333", ty: ghiGon((t) => (a(t) + b(t)) / 2, 0, D), r: ghiGon((t) => (Math.asin((b(t) - a(t)) / RONG) * 180) / Math.PI, 0, D, D, 0.08) }, bepMui({ sau: s, xoe: x, mui: m }), quang), { tron: true });
};
export default {
  y: "Như khuân tủ nặng lên bậc thang: tam giác khuỵu xuống, chống góc trái nhấc góc phải lên một bậc, đổi vai chống góc phải nhấc góc trái vượt lên, rồi đứng thẳng trên cao, tụt về chỗ cũ, đáy lún nặng",
  spec: khuan(940, {
    trai: "135S 2.8, 265L 2.8, 400S -2.7, 585L -2.7, 775S .6, 900G 0",
    phai: "135S 2.8, 145L 2.8, 275S -.1, 390L -.1, 500S -2.7, 585L -2.7, 775S .6, 900G 0",
    mui: "725L 0, 790S 1.5, 900G 0", xoe: "725L 0, 790S .7, 900G 0", quang: [724, 901],
  }),
  ve: veTam({
    net: "M10.8733 5.0547 4.1747 15.6187c-.5627.888.0747 2.048 1.1267 2.048H18.7c1.0507 0 1.6893-1.16 1.1267-2.048L13.1267 5.0547c-.524-.8253-1.728-.8253-2.252 0Z",
    to: "M13.9707 4.5187c-.4307-.6787-1.1667-1.0827-1.9707-1.0827s-1.54.4053-1.9707 1.0827L3.3293 15.084c-.4547.7187-.4827 1.6293-.0733 2.3747s1.1933 1.208 2.044 1.208H18.6987c.8507 0 1.6347-.4627 2.044-1.208s.3827-1.656-.0733-2.3747L13.9707 4.5187Z",
  }, "t", { T }),
};
