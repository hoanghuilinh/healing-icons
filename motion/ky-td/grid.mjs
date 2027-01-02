import { spec, net, mang, mo } from "../ky/_dung.mjs";
import { k60 } from "../ky/repeat-2.mjs";
import { oBo, nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { vanh, tam, nen } from "../ky/grid-layout-2.mjs";
// a (trên trái), c (dưới phải) luôn nhảy vòng ngoài; b (trên phải), d (dưới trái) cúi người luồn vòng trong. Hai cặp đi ngược chiều, sau hai nhịp mỗi ô ngồi chỗ ô chéo của mình.
const P = 2.6667, Q = 13.3333, R = 21.3333, E = 10.6667, D = 10.6667;
// Lúc nghỉ đường xén đứng ngoài mép ô 0,6 để mép không bị tô mờ hai lần; co vào 2,7 là ô hẹp đi 2,1.
const b = { n: "b", khoi: [Q, P, R, E], xen: [["bt", P - 0.6, -1, false], ["bl", Q - 0.6, -1]] }, d = { n: "d", khoi: [P, Q, E, R], xen: [["dt", R + 0.6, 1, false], ["dl", E + 0.6, 1]] };
const nho = (x) => [x + 1, x + 1, x + 7, x + 7], A = nho(P), C = nho(Q), to = (x) => oBo([x, x, x + 8, x + 8], 2.3333), ac = (v) => v("a", oBo(A)) + v("c", oBo(C));
const nhay = { tx: `8L 0, 22S ${D}, 27L ${D}, 33O ${D + 6}, 35L ${D + 6}, 41F ${D - 0.9}, 47O ${D + 0.25}, 53S ${D}`, ty: `6S .5, 8L .5, 14O -6, 16L -6, 22F .9, 27L .9, 41S ${D + 0.4}, 48S ${D}`, r: "6S -5, 8L -5, 12S -9, 19S 9, 24S 0, 27L 0, 31S -9, 38S 9, 45S -2, 52S 0" };
const luon = { tx: `8L 0, 22S ${-D}, 27L ${-D}, 30S ${-D + 0.85}, 38L ${-D + 0.85}, 42S ${-D}`, ty: `7S .85, 20L .85, 23S 0, 27L 0, 41S ${D + 0.4}, 48S ${D}` };
const cui = "5S 2.7, 20L 2.7, 24O 0", cui2 = "25L 0, 29S 2.7, 39L 2.7, 43O 0", K = (o, k = 1) => Object.fromEntries(Object.entries(o).map(([n, v]) => [n, k60(k === 1 || n === "r" ? v : nhan(k, v))]));
export default {
  y: "Nhảy cừu: hai ô chéo nhau vọt ra ngoài sân nhảy qua đầu ô bên cạnh đang rạp người luồn sang, giậm xuống, rồi lại nhảy tiếp qua ô thứ hai theo chiều dọc, hai cặp chạy ngược chiều nhau và đổi hẳn chỗ chéo cho nhau",
  spec: spec(1000, {
    a: { o: "6.6667 6.6667", ...K(nhay) }, c: { o: "17.3333 17.3333", ...K(nhay, -1) }, b: { o: "17.3333 6.6667", ...K(luon) }, d: { o: "6.6667 17.3333", ...K(luon, -1) },
    bt: { o: "12 12", up: "b", ty: k60(cui) }, bl: { o: "12 12", up: "b", tx: k60(cui2) }, dt: { o: "12 12", up: "d", ty: k60(nhan(-1, cui)) }, dl: { o: "12 12", up: "d", tx: k60(nhan(-1, cui2)) },
  }, { tron: true }),
  ve: {
    outline: vanh(b, 2) + vanh(d, 2) + ac(net), "outline-duo": mo(0.3, nen(b), nen(d), ac((n, h) => mang(n, h, 2))) + vanh(b) + vanh(d) + ac(net),
    fill: tam(b, 2) + tam(d, 2) + mang("a", to(P)) + mang("c", to(Q)), "fill-duo": mo(0.4, tam(b, 2), tam(d, 2)) + mang("a", to(P)) + mang("c", to(Q)),
  },
};
