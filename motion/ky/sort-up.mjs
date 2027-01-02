import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-up: tam giác là tia nước đài phun. Ba góc bo viết cho hướng xuống rồi xoay 180 độ, cùng số với tam giác trên của sort-arrows. =====
const T = hinhTam(180, [[7.8233, 15.668], [16.1767, 15.668], [12, 20.3333]], 0.6667);
/** Mốc viết bằng số khung hình 60 Hz. cung: kênh dời cả khối (ty âm là lên, gốc nghiêng mặc định ở chân đáy); bep: { sau, mui, xoe } như bepMui (mui âm: chóp vọt dài, sau âm: đáy tụt lại); quang: khoảng khung có bẹp, giãn. */
export const daiPhun = (dur, { bep, quang, o = "12 10", ...cung }) => spec(dur, tamGiac(dur, T, "t", { o, ...Object.fromEntries(Object.entries(cung).map(([k, v]) => [k, k60(v)])) }, bepMui(Object.fromEntries(Object.entries(bep).map(([k, s]) => [k, hamMoc(k60(s), dur)]))), quang.map((i) => (i * 50) / 3)), { tron: true });
export const VE = veTam({
  net: "M11.5027 3.2213 7.3267 7.888C6.9427 8.3173 7.2467 8.9987 7.824 8.9987H16.1747C16.7507 8.9987 17.056 8.3173 16.672 7.888L12.496 3.2213C12.2307 2.9253 11.768 2.9253 11.5027 3.2213Z",
  to: "M13.2427 2.5547C12.6093 1.8494 11.3907 1.8494 10.7587 2.5547L6.584 7.2214C6.1387 7.7187 6.032 8.404 6.3027 9.0134 6.5747 9.6227 7.1587 10.0013 7.8253 10.0013H16.1773C16.844 10.0013 17.428 9.6227 17.7 9.0134 17.9707 8.404 17.864 7.7187 17.4187 7.2227L13.244 2.556 13.2427 2.5547Z",
}, "t", { T, mo: false });
export default {
  y: "Đài phun nước: tam giác bị hút tuột xuống đáy, bẹp lại nén hơi, rồi phụt thẳng lên kéo dài chóp như tia nước, tới đỉnh thì bồng bềnh trên đầu tia, lắc nghiêng qua lại nhỏ dần rồi hạ êm",
  spec: daiPhun(950, {
    ty: "12S 11.6, 18L 11.6, 28O 2, 34S -.7, 39S 1.5, 46S -.7, 54S 0",
    tx: "27L 0, 34S 1, 42S -.7, 50S 0", r: "26L 0, 34S 9, 42S -7, 49S 2.5, 55S 0",
    bep: { sau: "5S -1.3, 11S 0, 15S .8, 18L .8, 24S -1.1, 30S 0", mui: "11L 0, 15S .2, 18L .2, 24S -2, 25L -2, 31S 0, 34S .2, 40S 0", xoe: "5S -.3, 11S 0, 15S 1.2, 18L 1.2, 24S -.7, 30S .3, 38S 0" }, quang: [0.06, 41],
  }),
  ve: VE,
};
