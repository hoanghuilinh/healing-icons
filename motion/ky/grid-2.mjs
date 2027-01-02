import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// e: ô thoi trên phải; a (trên trái), b (dưới trái), c (dưới phải): ba bạn ngồi ngay.
const TAM = { a: "6.6667 6.6667", b: "6.6667 17.3333", c: "17.3333 17.3333", e: "17.3333 6.6667" }, X = { a: [3.6667, 3.6667], b: [3.6667, 14.3333], c: [14.3333, 14.3333] };
const V = (n) => oBo([...X[n], X[n][0] + 6, X[n][1] + 6]), D = (n) => oBo([...X[n].map((v) => v - 1), X[n][0] + 7, X[n][1] + 7], 2.3333), ba = (f) => [..."abc"].map(f).join("");
const THOI = "M20.6331 5.7237 18.276 3.3667C17.7553 2.846 16.9111 2.846 16.3904 3.3667L14.0333 5.7237C13.5127 6.2445 13.5127 7.0887 14.0333 7.6094L16.3904 9.9664C16.9111 10.4871 17.7553 10.4871 18.276 9.9664L20.6331 7.6094C21.1537 7.0887 21.1537 6.2445 20.6331 5.7237Z";
const THOID = "m21.34 5.0173-2.3587-2.3587c-.908-.9067-2.388-.908-3.2987 0l-2.3587 2.3587c-.908.9093-.908 2.3893 0 3.2987l2.3587 2.3587c.4547.4533 1.052.6813 1.6493.6813s1.1947-.2267 1.6493-.6813l2.3587-2.3587c.908-.9093.908-2.3893 0-3.2987Z";
export const VE = {
  outline: ba((n) => net(n, V(n))) + net("e", THOI, 2), "outline-duo": mo(0.3, mang("e", THOI, 2)) + ba((n) => net(n, V(n))) + net("e", THOI),
  fill: ba((n) => mang(n, D(n))) + mang("e", THOID, 2), "fill-duo": mo(0.4, ba((n) => mang(n, D(n), 2))) + mang("e", THOID),
};
/** Mốc từng ô đếm bằng khung 60 Hz. */
export const nghich = (dur, moc) => spec(dur, Object.fromEntries(Object.entries(TAM).map(([n, o]) => [n, { o, ...(n === "e" ? { deu: 90 } : {}), ...Object.fromEntries(Object.entries(moc[n]).map(([k, v]) => [k, k60(v)])) }])), { tron: true });
export default {
  y: "Đứa nghịch ngợm: ba bạn nghiêng sang nhắc, ô thoi miễn cưỡng xoay ngồi ngay ngắn lại, cựa quậy hai cái, rồi bật xoay tít về thế thoi làm ba bạn giật mình né ra",
  spec: nghich(950, {
    e: { r: "5S 9, 13S -48, 15S -45, 18L -45, 21S -35, 24S -54, 38S 97, 43S 87, 49S 90", s: "5S 1, 13S .95, 24S .93, 32S 1.13, 42S .98, 49S 1", tx: "5L 0, 13S .5, 24S .7, 32S -.2, 42S 0", ty: "5L 0, 13S -.5, 24S -.7, 32S .2, 42S 0" },
    a: { r: "6S 9, 12L 9, 17S 0, 26L 0, 32O -14, 42S 3, 50S 0", tx: "6S .5, 12L .5, 17S 0, 26L 0, 32O -1.7, 42S .3, 50S 0" },
    c: { r: "1L 0, 7S -9, 13L -9, 18S 0, 28L 0, 34O 14, 44S -3, 52S 0", ty: "1L 0, 7S -.5, 13L -.5, 18S 0, 28L 0, 34O 1.7, 44S -.3, 52S 0" },
    b: { r: "30L 0, 36O -9, 46S 2, 53S 0", tx: "30L 0, 36O -1.1, 46S 0", ty: "30L 0, 36O 1.1, 46S 0" },
  }),
  ve: VE,
};
