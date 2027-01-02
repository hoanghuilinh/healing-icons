import { hangRao } from "../ky/square-dashed-2.mjs";
import { tach } from "./_td.mjs";
import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
// Mỗi mảnh dời theo đường chéo một quãng v (âm là về góc trên trái): cọc đầu đi trước, sóng kéo truyền dần tới cọc đối diện, rồi dội ngược.
const hai = (v) => ({ tx: v, ty: v });
const dau = "6S .9, 8L .9, 19S -5.6, 23S -5.1, 25L -5.1, 31F .9, 38S 1, 46S -.3, 52S 0", day1 = "6S .6, 9L .6, 21S -4.2, 25S -3.9, 26L -3.9, 36S 1.9, 39L 1.9, 47S -.3, 54S 0", giua = "7S .4, 11L .4, 23S -2.7, 27L -2.7, 38S 2.5, 40L 2.5, 49S -.2, 55S 0", day2 = "13L 0, 24S -1.5, 29L -1.5, 38S 3.7, 41S 3.6, 51S -.3, 56S 0", cuoi = "15L 0, 25S -.5, 29L -.5, 38S 5, 42S 4.5, 50S -.5, 58S 0";
// Dây d0, d1, d2, d3 viết theo trục riêng: dọc cạnh và ra ngoài.
const dayCheo = (k, v) => ({ doc: nhan([1, 1, -1, -1][k], v), ra: nhan([-1, 1, 1, -1][k], v) }), nga = (d) => nhan(d, "6S -3, 9L -3, 20S 9, 26L 9, 33S -6, 42S 0"), nga2 = (d) => nhan(d, "14L 0, 24S 6, 30L 6, 38S 9, 42L 9, 51S -2, 57S 0");
const d1 = { h: "6S -.3, 20S 1.1, 26L 1.1, 32S -.3, 41S 0", vong: "12L 0, 20S -.9, 25L -.9, 31S 1.5, 38S -.6, 46S 0" }, d2 = { h: "14L 0, 24S .6, 30L .6, 39S 1.1, 43L 1.1, 50S -.2, 56S 0", vong: "24L 0, 29L 0, 38S -.9, 42L -.9, 49S .9, 57S 0" };
// Nền kéo dài theo đường chéo cùng hai cọc: [khung, đường cong, tâm dời, độ giãn].
const keo = [[6, "S", 0.45, -0.027], [8, "L", 0.45, -0.027], [20, "S", -2.5, 0.145], [27, "L", -2.5, 0.145], [33, "S", 0.5, -0.01], [39, "S", 2.5, 0.145], [42, "L", 2.4, 0.13], [51, "S", 0, 0]], gian = (f) => keo.map(([t, e, c, a]) => `${t}${e} ${+f(c, tach(1 + a, a, a, 1 + a)).toFixed(3)}`).join(", ");
const NEN = { ...hai(gian((c) => c)), r: gian((c, m) => m.r), k: gian((c, m) => m.k), sx: gian((c, m) => m.sx), sy: gian((c, m) => m.sy) };
const R = hangRao(1050, {
  coc: [{ ...hai(dau), r: "6S 8, 12S -14, 17S 10, 24S -6, 31F 0" }, hai(giua), { ...hai(cuoi), r: "31L 0, 37S 12, 42S -8, 50S 0" }, hai(giua)],
  day: [{ ...dayCheo(0, day1), r: nga(1), ...d1 }, { ...dayCheo(1, day2), r: nga2(-1), ...d2 }, { ...dayCheo(2, day2), r: nga2(1), ...d2 }, { ...dayCheo(3, day1), r: nga(-1), ...d1 }],
  nen: NEN,
}, 0.4, 0.16);
export default {
  y: "Giật cọc kéo cả rào: cọc góc trên trái bị lay rồi giật phắt ra khỏi khung, lôi dây và các cọc khác đi theo từng mắt xích, tuột tay thì cọc cắm ngược trở lại, cú dội chạy dọc rào hất bật cọc đối diện ở góc dưới phải văng ra, rồi nó cũng cắm phập về chỗ",
  spec: R.spec, ve: R.ve,
};
