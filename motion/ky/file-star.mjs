import { spec, net, mang, den } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
// Dấu sao dùng chung cho các họ (folder-star, user-star, users-star): đỉnh sao ở (x, y), tâm thật cách đỉnh 3,417.
export const SAO = (x, y) => `M${x} ${y}l1.004 2.035l2.246 .326l-1.625 1.584l.384 2.237l-2.009-1.056l-2.009 1.056l.384-2.237l-1.625-1.584l2.246-.326z`;
export const KHOI = (x, y) => `M${x} ${y - 0.75}c.2855 0 .5463 .1621 .6726 .4182l.8295 1.6812l1.8557 .2694c.2825 .041 .5172 .2389 .6055 .5104s.0147 .5696-.1898 .7689l-1.3426 1.3087l.3173 1.8483c.0483 .2814-.0673 .5658-.2983 .7336s-.5371 .19-.7898 .0572l-1.6601-.8726l-1.66 .8726c-.2527 .1328-.5589 .1106-.7899-.0572s-.3466-.4522-.2983-.7336l.3173-1.8483l-1.3426-1.3087c-.2044-.1993-.278-.4974-.1898-.7689s.323-.4694 .6056-.5104l1.8556-.2694l.8295-1.6812c.1264-.2561 .3871-.4182 .6726-.4182z`;
/** nen: Outline Duo có mảng mờ trong sao. */
export const veSao = (x, y, c, s) => /fill/.test(s) ? mang("sao", KHOI(x, y), c) : (s === "outline-duo" ? mang("sao", SAO(x, y), 2, 'opacity=".3"') : "") + net("sao", SAO(x, y), c);
/** Khoảng hở 1,5 quanh sao; bot: hẹp lại bao nhiêu. */
export const hoSao = (x, y, part = "sao", bot = 0) => den(part, KHOI(x, y), `stroke="#000" stroke-width="${3 - 2 * bot}" stroke-linejoin="round"`);
/** Sao nhún, nhảy lên xoay đúng một cánh, rơi đáp lúc T, bẹp nhẹ rồi yên. Nhún và bẹp nằm ở `nhay` (mang sao) để luôn bẹp theo chiều đứng dù sao đang xoay. */
export const nhaySao = (dur, x, y, T = 535, { cao = 1.5, ngang = -0.4, co = 0.92 } = {}) => ({
  nhay: {
    o: `${x} ${y + 6.93}`,
    tx: `2L -.13, 150O -.4, 340O ${ngang}, ${T - 135}L ${ngang}, ${T}F -.4, ${T + 65}L -.4, ${T + 190}G -.13, ${dur - 3}L -.13, ${dur - 1}L 0`,
    ty: `2L -.13, 150O -.13, 185L -.13, 350O ${-cao}, ${T - 135}L ${-cao}, ${T}F -.13, ${dur - 3}L -.13, ${dur - 1}L 0`,
    sx: `150O 1.07, 185L 1.07, 340O ${co}, ${T - 135}L ${co}, ${T}F 1, ${T + 65}O 1.06, ${T + 200}G 1`,
    sy: `150O .84, 185L .84, 340O ${co + 0.03}, ${T - 135}L ${co}, ${T}F 1, ${T + 65}O .88, ${T + 200}G 1.02, ${T + 300}G 1`,
  },
  sao: { o: `${x} ${y + 3.417}`, up: "nhay", deu: 72, r: `165L 0, ${T}S 73, ${T + 100}O 73, ${T + 220}G 72` },
});
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, hích trang giấy ngả ra, góc giấy gập hé lên, sao đáp xuống bẹp nhẹ thì trang bật về",
  spec: spec(880, {
    ...nhaySao(880, 14, 11.068),
    than: { o: "9 17", r: "205L 0, 350O -5.6, 520L -5.6, 670G 1.3, 810G 0", tx: "205L 0, 350O -.4, 520L -.4, 670G 0" },
    ...gap(880, "220L 1, 370O .43, 520L .43, 680G 1.08, 810G 1"),
    // Dòng chữ dưới rụt lại một chút để không dính khoảng hở quanh dấu.
    chu2: { o: "5.75 9.75", up: "than", d: "185L 0, 290O .2, 520L .2, 660G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [8.343, 9.1188], dai: [10.25, 10.25, 10.25], chu2: "chu2", ho: hoSao(14, 11.068) + hoSao(14, 11.068, "than", 0.12), goc: "M11 13.4H8.47C8.45 14.1 8.65 14.75 9.081 15.175L9.65 15.73V16.2H11z" }), (c, s) => veSao(14, 11.068, c, s)),
};
