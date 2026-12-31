import { spec, net, mang, den } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
// Dấu sao dùng chung cho các họ (folder-star, user-star, users-star): đỉnh sao ở (x, y), tâm thật cách đỉnh 3,417.
export const SAO = (x, y) => `M${x} ${y}l1.3387 2.7133l2.9947 .4347l-2.1667 2.112l.512 2.9827l-2.6787-1.408l-2.6787 1.408l.512-2.9827l-2.1667-2.112l2.9947-.4347z`;
export const KHOI = (x, y) => `M${x} ${y - 1}c.3807 0 .7284 .2161 .8968 .5576l1.106 2.2416l2.4743 .3592c.3767 .0547 .6896 .3185 .8073 .6805s.0196 .7595-.2531 1.0252l-1.7901 1.7449l.4231 2.4644c.0644 .3752-.0897 .7544-.3977 .9781s-.7161 .2533-1.0531 .0763l-2.2135-1.1635l-2.2133 1.1635c-.3369 .1771-.7452 .1475-1.0532-.0763s-.4621-.6029-.3977-.9781l.4231-2.4644l-1.7901-1.7449c-.2725-.2657-.3707-.6632-.2531-1.0252s.4307-.6259 .8075-.6805l2.4741-.3592l1.106-2.2416c.1685-.3415 .5161-.5576 .8968-.5576z`;
/** nen: Outline Duo có mảng mờ trong sao. */
export const veSao = (x, y, c, s) => /fill/.test(s) ? mang("sao", KHOI(x, y), c) : (s === "outline-duo" ? mang("sao", SAO(x, y), 2, 'opacity=".3"') : "") + net("sao", SAO(x, y), c);
/** Khoảng hở 1,5 quanh sao; bot: hẹp lại bao nhiêu. */
export const hoSao = (x, y, part = "sao", bot = 0) => den(part, KHOI(x, y), `stroke="#000" stroke-width="${4 - 2 * bot}" stroke-linejoin="round"`);
/** Sao nhún, nhảy lên xoay đúng một cánh, rơi đáp lúc T, bẹp nhẹ rồi yên. Nhún và bẹp nằm ở `nhay` (mang sao) để luôn bẹp theo chiều đứng dù sao đang xoay. */
export const nhaySao = (dur, x, y, T = 535, { cao = 2, ngang = -0.5333, co = 0.92 } = {}) => ({
  nhay: {
    o: `${x} ${y + 9.24}`,
    tx: `2L -.1733, 150O -.5333, 340O ${ngang}, ${T - 135}L ${ngang}, ${T}F -.5333, ${T + 65}L -.5333, ${T + 190}G -.1733, ${dur - 3}L -.1733, ${dur - 1}L 0`,
    ty: `2L -.1733, 150O -.1733, 185L -.1733, 350O ${-cao}, ${T - 135}L ${-cao}, ${T}F -.1733, ${dur - 3}L -.1733, ${dur - 1}L 0`,
    sx: `150O 1.07, 185L 1.07, 340O ${co}, ${T - 135}L ${co}, ${T}F 1, ${T + 65}O 1.06, ${T + 200}G 1`,
    sy: `150O .84, 185L .84, 340O ${co + 0.03}, ${T - 135}L ${co}, ${T}F 1, ${T + 65}O .88, ${T + 200}G 1.02, ${T + 300}G 1`,
  },
  sao: { o: `${x} ${y + 4.556}`, up: "nhay", deu: 72, r: `165L 0, ${T}S 73, ${T + 100}O 73, ${T + 220}G 72` },
});
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, hích trang giấy ngả ra, góc giấy gập hé lên, sao đáp xuống bẹp nhẹ thì trang bật về",
  spec: spec(880, {
    ...nhaySao(880, 18.6667, 14.7573),
    than: { o: "12 22.6667", r: "205L 0, 350O -5.6, 520L -5.6, 670G 1.3, 810G 0", tx: "205L 0, 350O -.5333, 520L -.5333, 670G 0" },
    ...gap(880, "220L 1, 370O .43, 520L .43, 680G 1.08, 810G 1"),
    // Dòng chữ dưới rụt lại một chút để không dính khoảng hở quanh dấu.
    chu2: { o: "7.6667 13", up: "than", d: "185L 0, 290O .2, 520L .2, 660G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [11.124, 12.1584], dai: [13.6667, 13.6667, 13.6667], chu2: "chu2", ho: hoSao(18.6667, 14.7573) + hoSao(18.6667, 14.7573, "than", 0.16), goc: "M14.6667 17.8667H11.2933C11.2667 18.8 11.5333 19.6667 12.108 20.2333L12.8667 20.9733V21.6H14.6667z" }), (c, s) => veSao(18.6667, 14.7573, c, s)),
};
