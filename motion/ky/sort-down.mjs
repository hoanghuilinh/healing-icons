import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-down: tam giác là quả bóng. Ba góc bo cùng số với tam giác dưới của sort-arrows. =====
const T = hinhTam(0, [[7.8233, 15.668], [16.1767, 15.668], [12, 20.3333]], 0.6667);
/** Mốc viết bằng số khung hình 60 Hz. cung: kênh dời cả khối (gốc nghiêng mặc định ở chóp); bep: { sau, mui, xoe } như bepMui; quang: khoảng khung có bẹp, giãn. */
export const bongRoi = (dur, { bep, quang, o = "12 21.3333", ...cung }) => spec(dur, tamGiac(dur, T, "t", { o, ...Object.fromEntries(Object.entries(cung).map(([k, v]) => [k, k60(v)])) }, bepMui(Object.fromEntries(Object.entries(bep).map(([k, s]) => [k, hamMoc(k60(s), dur)]))), quang.map((i) => (i * 50) / 3)), { tron: true });
export const VE = veTam({
  net: "M11.5027 20.7787 7.3267 16.112C6.9427 15.6827 7.2467 15.0013 7.824 15.0013H16.1747C16.7507 15.0013 17.056 15.6827 16.672 16.112L12.496 20.7787C12.2307 21.0747 11.768 21.0747 11.5027 20.7787Z",
  to: "M17.6973 14.988C17.4253 14.3787 16.8413 14 16.1747 14H7.824C7.1573 14 6.5733 14.3787 6.3013 14.988 6.0307 15.5973 6.1373 16.2827 6.5827 16.7787L10.7573 21.4453C11.0733 21.7987 11.5267 22.0013 12 22.0013 12.4733 22.0013 12.9253 21.8 13.2427 21.4453L17.4173 16.78C17.8627 16.2827 17.968 15.5973 17.6973 14.988Z",
}, "t", { T, mo: false });
export default {
  y: "Quả bóng rơi: tam giác được nhấc bổng lên tận nóc, rơi thẳng xuống đất, chóp bẹp dúm và hông bè ra, rồi nẩy lên thẳng đứng hai lần, mỗi lần thấp hơn, và đậu yên",
  spec: bongRoi(950, {
    ty: "3S .9, 14O -11.3, 16L -11.3, 24F 0, 27L .3, 34O -5, 41F 0, 43L .2, 47O -1.5, 51F 0",
    bep: { sau: "3S .9, 9S -1.1, 15S 0, 21S -.9, 23L -.9, 27S .95, 31S -.8, 34S 0, 40L -.5, 43S .7, 46S -.2, 50S 0", mui: "23L 0, 27S .4, 30S 0, 40L 0, 43S .25, 46S 0", xoe: "3S .4, 9S -.3, 15S 0, 21S -.3, 23L -.3, 27S 1.1, 30S -.3, 34S 0, 40L -.1, 43S .7, 46S 0" }, quang: [0.06, 51],
  }),
  ve: VE,
};
