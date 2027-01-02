import { spec, net, mang, AN } from "./_dung.mjs";
import { dVong } from "./clone.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { k60 } from "./repeat-2.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veHai, vongTruoc } from "./circle-copy.mjs";
const C = 14.3333, SAU = "M11.1149 20.8968C12.0893 21.376 13.1736 21.6667 14.3333 21.6667C18.384 21.6667 21.6667 18.3841 21.6667 14.3333C21.6667 13.1745 21.3759 12.0901 20.8968 11.1152";
// Cung động vẽ sẵn xoay ngược 45 độ: lun xoay trả lại, nên co giãn chạy đúng dọc và ngang đường chéo.
const P = (g) => `${(C + 7.3107 * Math.cos((g * Math.PI) / 180)).toFixed(4)} ${(C + 7.3107 * Math.sin((g * Math.PI) / 180)).toFixed(4)}`;
const BAT = `M${P(71.1)}` + Array.from({ length: 16 }, (_, i) => `A7.3107 7.3107 0 0 0 ${P(71.1 - (142.2 * (i + 1)) / 16)}`).join("");
/** bong: { dat, doc, ngang } của bóng; bat: của bạt (theo trục chéo 45 độ), lac: bạt đu quanh tâm bóng, độ. */
export const tang = (dur, { bong, bat, lac }) => {
  const k = Object.fromEntries(Object.entries(bat).map(([a, m]) => [a, k60(m)])), B = (c, r) => lun(dur, { h: 45, ...k }, r, [c, c], r);
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, dia = B(14.6667, 8), g = B(C, 7.3107);
  // Đu: tâm bạt trượt ngang đường chéo (vuông góc với hướng bóng rơi), bạt nghiêng theo, như treo ở tâm bóng.
  if (lac) for (const [p, l] of [[g, 6.6], [dia, 7.54]]) {
    const q = doc("r", k60(lac), dur), D = doc("tx", k.dat, dur), goc = (t) => ((45 + q(t)) * Math.PI) / 180, nut = nutCua(k60(lac), k.dat);
    p.tx = gonMoc((t) => (l + D(t)) * Math.cos(goc(t)) - l * Math.SQRT1_2, dur, 0.015, nut); p.ty = gonMoc((t) => (l + D(t)) * Math.sin(goc(t)) - l * Math.SQRT1_2, dur, 0.015, nut); p.r1 = k60(lac);
  }
  return spec(dur, { ...vongTruoc(dur, 9.6667, 9.3333, bong), bat: { ...g, op }, dia: { ...dia, op } }, { tron: true });
};
export const VE = veHai(9.6667, 9.3333, (c) => net("yen", SAU, c) + net("bat", BAT, c, AN), dVong(14.6667, 14.6667, 8)(), mang("y2", dVong(9.6667, 9.6667, 8.3333)()) + mang("yen", "M14.3332 22.6667C13.0825 22.6667 11.8515 22.3731 10.6731 21.7936 10.1776 21.5501 9.9732 20.9512 10.2173 20.4551 10.4621 19.9596 11.0624 19.7545 11.5559 19.9993 12.4569 20.442 13.3912 20.6667 14.3332 20.6667 17.8253 20.6667 20.6665 17.8255 20.6665 14.3333 20.6665 13.3919 20.4419 12.4577 19.9992 11.556 19.7557 11.0599 19.9608 10.4609 20.4563 10.2175 20.9536 9.9747 21.552 10.1791 21.7948 10.6745 22.3729 11.8529 22.6665 13.084 22.6665 14.3333 22.6665 18.9284 18.9283 22.6667 14.3332 22.6667Z", 2) + net("bat", BAT, 2, AN), ["M9.3335 17.3333C13.7517 17.3333 17.3335 13.7516 17.3335 9.3333 17.3335 4.9151 13.7517 1.3333 9.3335 1.3333 4.9152 1.3333 1.3335 4.9151 1.3335 9.3333 1.3335 13.7516 4.9152 17.3333 9.3335 17.3333Z", "M17.3335 9.3333C17.3335 13.7516 13.7517 17.3333 9.3335 17.3333 8.5252 17.3333 7.745 17.2135 7.0096 16.9905 8.0052 20.2755 11.0567 22.6667 14.6668 22.6667 19.0851 22.6667 22.6668 19.0849 22.6668 14.6667 22.6668 11.0566 20.2756 8.0051 16.9907 7.0094 17.2136 7.7449 17.3335 8.5251 17.3335 9.3333Z"]);
export default {
  y: "Bóng trên bạt: bóng nhún rồi nẩy lên góc trên trái, rơi dộng vào lòng bạt, bạt võng xuống căng hết cỡ, tâng trả bóng lên, bóng nẩy thêm một cái nhỏ rồi nằm yên",
  spec: tang(1000, {
    bong: {
      dat: "6S .9, 8L .9, 16O -1.65, 19L -1.65, 27F 2.6, 31O 3.35, 33L 3.35, 41O -1.5, 43L -1.5, 50F .7, 59S 0",
      doc: "6S -.05, 8L -.05, 14O .03, 19S 0, 25L .03, 31O -.12, 33L -.12, 39O .03, 48S 0, 51O -.03, 59S 0", ngang: "6S .03, 8L .03, 14O -.02, 19S 0, 25L -.02, 31O .07, 33L .07, 39O -.02, 48S 0, 51O .02, 59S 0",
    },
    bat: {
      dat: "6S .5, 8L .5, 13O -.6, 19S -.5, 25L -.1, 31O 1.35, 33L 1.35, 38O -.7, 45S .25, 49L .1, 52O .5, 59S 0",
      doc: "25L 0, 31O .11, 33L .11, 38O -.08, 45S .03, 52S 0", ngang: "25L 0, 31O -.05, 33L -.05, 38O .04, 45S -.01, 52S 0",
    },
  }),
  ve: VE,
};
