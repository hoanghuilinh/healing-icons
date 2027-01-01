import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { CHAY, NGHI, ten, tuyen, veBo } from "./arrows-opposite-direction-x.mjs";
// Bốn mũi chĩa vào quả bóng ở tâm. Dùng: bop(dur, { mui, duoi, xoe }, bong, { lech, quay }): mũi dương là đi vào tâm, các mũi sau trễ `lech` ms ở các mốc trước `giu` (bóng bung thì cả bốn văng cùng lúc);
// bong: bán kính giữa nét của bóng trừ 3 (bóng to nhỏ bằng hai đĩa trong mặt nạ nên nét luôn dày 2); quay: cả bốn mũi vặn quanh tâm, độ.
const k = [[1, 1], [-1, 1], [-1, -1], [1, -1]], dat = ([x, y], [a, b]) => [12 + x * a, 12 + y * b];
const TEN = ["a", "b", "c", "d"].map((n, i) => ten(n, dat(k[i], [-4.3333, -4.3333]), dat(k[i], [-8.6667, -8.6667]), [dat(k[i], [-4.3333, -9]), dat(k[i], [-9, -4.3333])], { them: 9, xoe: true }));
export const bop = (dur, v, bong, { lech = 25, giu, quay }) => spec(dur, {
  ...NGHI(dur), ...(quay ? { q: { o: "12 12", r: quay } } : {}),
  ...Object.assign({}, ...TEN.map((T, i) => T.di(dur, { ...Object.fromEntries(Object.entries(v).map(([n, m]) => [n, m.replace(/(^|, )(\d+)/g, (_, a, t) => a + (+t < giu ? +t + i * lech : t))])), ...(quay ? { up: "q" } : {}) }))),
  bn: { o: "12 12", s: tuyen(bong, 1 / 4, 1).replace(/^0L [\d.]+, /, "") }, bl: { o: "12 12", s: tuyen(bong, 1 / 2, 1).replace(/^0L [\d.]+, /, "") }, bg: { o: "12 12", s: tuyen(bong, 1 / 3, 1).replace(/^0L [\d.]+, /, "") }, bm: { o: "12 12", ...CHAY(dur) },
}, { tron: true });
const dia = (r) => `M${12 - r} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const vong = (c) => net("yen", dia(3), c) + `<mask id="IDt" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="bn" fill="#fff" d="${dia(4)}"/><path data-part="bl" fill="#000" d="${dia(2)}"/></mask><g data-lop="" mask="url(#IDt)">${mang("bm", "M2 2h20v20h-20z", c, AN)}</g>`;
const V = veBo([
  { i: 0, net: "M7.6667 3V7.6667H3M7.6667 7.6667 3.3333 3.3333", to: "M3 8.6667h4.6667c.1307 0 .26-.0267.3827-.0773.244-.1013.4387-.296.54-.54.0507-.1227.0773-.252.0773-.3827V3c0-.552-.448-1-1-1s-1 .448-1 1v2.252l-2.6267-2.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267h-2.252c-.552 0-1 .448-1 1s.448 1 1 1Z" },
  { i: 1, net: "M21 7.6667H16.3333V3M16.3333 7.6667 20.6667 3.3333", to: "M21 6.6667h-2.252l2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-2.6267 2.6267v-2.252c0-.552-.448-1-1-1s-1 .448-1 1v4.6667c0 .1307.0267.26.0773.3827.1013.244.296.4387.54.54.1227.0507.252.0773.3827.0773h4.6667c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  { i: 2, net: "M16.3333 21V16.3333H21M16.3333 16.3333 20.6667 20.6667", to: "M21 15.3333h-4.6667c-.1307 0-.26.0267-.3827.0773-.244.1013-.4387.296-.54.5413-.0507.1227-.0773.252-.0773.3827v4.6667c0 .552.448 1 1 1s1-.448 1-1v-2.252l2.6267 2.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267h2.252c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  { i: 3, net: "M3 16.3333H7.6667V21M7.6667 16.3333 3.3333 20.6667", to: "M8.0493 15.4107c-.1227-.0507-.252-.0773-.3827-.0773H3c-.552 0-1 .448-1 1s.448 1 1 1h2.252l-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l2.6267-2.6267v2.252c0 .552.448 1 1 1s1-.448 1-1v-4.6667c0-.1307-.0267-.26-.0773-.3827-.1013-.244-.296-.4387-.54-.5413Z" },
].map((m) => ({ ...m, dong: TEN[m.i].net })));
export default {
  y: "Bốn mũi lùi ra góc rồi xúm vào lần lượt bóp quả bóng ở giữa cho nhỏ lại, ghì một nhịp, bóng phồng bật trở lại hất văng cả bốn mũi ra ngoài",
  spec: bop(900, {
    mui: "140S -1.8, 160L -1.8, 265F .15, 292L .15, 420S 1.45, 465L 1.45, 590O -2.5, 760G .2, 870G 0",
    duoi: "140S -1.8, 160L -1.8, 265F .15, 292L .15, 420S 2.65, 465L 2.65, 590O -2.5, 760G .3, 870G 0",
    xoe: "140S -4, 160L -4, 265F -5, 292L -5, 420S 7, 465L 7, 590O -6, 760G 1, 870G 0",
  }, "290L 0, 420S -1.3, 468L -1.3, 600O .95, 630L .95, 780G -.1, 870G 0", { giu: 300 }),
  ve: {
    outline: vong(2) + V.outline,
    "outline-duo": mang("bg", dia(3), 2, 'opacity=".3"') + vong(1) + V["outline-duo"],
    fill: mang("bn", dia(4), 2) + V.fill,
    "fill-duo": mo(0.4, mang("bn", dia(4), 2)) + V["fill-duo"],
  },
};
