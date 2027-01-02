import { spec } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { veCham } from "./grip-dots.mjs";
// Ba cặp răng khoá: 1 trên, 2 giữa, 3 dưới; a là hàng trái, b là hàng phải.
const Y = [5, 12, 19];
const soi = (m) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${-v + 0}`);
/** moc: [[tx, ty hàng trái], [tx, ty hàng trái], ...] cho cặp 1, 2, 3; hàng phải soi ngang; ty tách hai phần: [lệch răng (hàng phải ngược dấu), cùng dời (hai hàng như nhau)]. Mốc đếm bằng khung 60 Hz. */
export const rang = (dur, moc, root) => spec(dur, {
  ...(root ? { root: { o: "12 12", ty: k60(root) } } : {}),
  ...Object.fromEntries(moc.flatMap(([x, lech, cung], i) => ["a", "b"].map((h, j) => [h + (i + 1), { o: `${j ? 15 : 9} ${Y[i]}`, tx: k60(j ? soi(x) : x), ty: k60(j ? soi(lech) : lech), ...(cung ? { ty2: k60(cung) } : {}) }]))),
}, { tron: true });
export const VE = veCham(Y.flatMap((y, i) => [["a" + (i + 1), [[9, y]], i === 1], ["b" + (i + 1), [[15, y]], i === 1]]));
const LECH = (t, r) => `${t}L 0, ${t + 6}S -1.75, ${r}L -1.75, ${r + 6}S 0`;
export default {
  y: "Khoá kéo: miệng khoá hé ra, rồi con chạy kéo rẹt từ dưới lên, từng cặp răng khép sát cài so le vào nhau thành một dải, tới đỉnh khựng một nhịp, rồi toác ra một mạch từ trên xuống và khép về",
  spec: rang(900, [
    ["6S -1.5, 8L -1.5, 14S 1.75, 22L 1.75, 30S -2.6, 32L -2.6, 42S .3, 50S 0", LECH(8, 22), "6S .9, 8L .9, 14S 0, 22L 0, 27S .5, 38S 0"],
    ["6S -.9, 7L -.9, 13S 1.75, 23L 1.75, 30S -2.2, 32L -2.2, 43S .25, 51S 0", LECH(7, 23), "6S .5, 7L .5, 13S 0"],
    ["5S -.3, 11S 1.75, 24L 1.75, 31S -1.9, 33L -1.9, 44S .2, 52S 0", LECH(5, 24)],
  ], "13L 0, 17S -.9, 22L -.9, 30S .5, 41S 0"),
  ve: VE,
};
