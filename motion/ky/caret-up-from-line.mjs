import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach } from "./caret-down.mjs";
import { TU } from "./caret-down-from-line.mjs";
import { veCoVach } from "./caret-down-to-line.mjs";
// Nắp ấm sôi: vạch là mặt nước, phồng lên (vong âm) đội tam giác. soi(D, { r, tx, ty, vong, dat, mui, xoe, quang }); dat dời cả vạch, tối đa 1.
export const T = hinhTam(180, TU), VACH = [[4.3333, 20.3333], [19.6667, 20.3333]];
export const soi = (D, { r, tx, ty, vong, dat, mui = "0L 0", xoe = "0L 0", quang }) => spec(D, {
  ...tamGiac(D, T, "t", { o: "12 15", r, ty, ...(tx ? { tx } : {}) }, quang && bepMui({ mui: hamMoc(mui, D), xoe: hamMoc(xoe, D) }), quang),
  ...vach(D, "v", VACH, 0, hamMoc(vong, D), { cung: { ty: dat } }),
}, { tron: true });
export default {
  y: "Như nắp ấm nước sôi: tam giác nặng đè vạch xuống, vạch sùng sục phồng lên làm nắp lập cập nghiêng qua nghiêng lại, rồi hơi phụt một cái hất nắp bay ngửa lên, vạch xẹp, nắp rơi đậy phập lại",
  spec: soi(940, {
    ty: "125S 1.6, 215S -.1, 280S 1.1, 350S -.7, 410S .9, 545S -2.5, 585L -2.5, 745S .9, 880G 0",
    r: "125L 0, 215S -7.5, 280S 2, 350S 8.5, 410S 2, 560S -12, 585L -12, 745S 2, 880G 0",
    vong: "150L 0, 215S -1.1, 280S .2, 350S -1.6, 410S .3, 510S -2.2, 620S .9, 715S 0, 775S .9, 890G 0", dat: "40L 0, 150S .9, 410L .9, 510S 0, 715L 0, 775S .8, 890G 0",
  }),
  ve: veCoVach({
    net: "M10.8733 4.4427 4.632 14.2853c-.5627.888.0747 2.048 1.1267 2.048H18.2427c1.0507 0 1.6893-1.16 1.1267-2.048L13.1267 4.4427c-.524-.8253-1.728-.8253-2.252 0Z",
    to: "M5.7573 17.3333H18.2427c.8507 0 1.6347-.4627 2.044-1.208s.3827-1.656-.0733-2.3747L13.972 3.9067c-.4307-.6787-1.168-1.0827-1.972-1.0827s-1.54.4053-1.972 1.0827L3.7867 13.7507c-.456.7187-.4827 1.6293-.0733 2.3747s1.1947 1.208 2.044 1.208Z",
  }, T, VACH, 0),
};
