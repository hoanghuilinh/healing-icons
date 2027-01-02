import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { duongGon, nacUon, somHon, veUon } from "./share-left-3.mjs";
// ===== Dùng chung với share-right-2 (soi gương, h = -1): hộp hở góc, ba thành phồng lõm được. Mỗi khung hình hiện một nấc vẽ sẵn nên nét luôn dày 2 =====
const R = 2.6667, K0 = 1.4728;
/** [p, d, t, n]: thành đối diện miệng, đáy, thành bên miệng phồng ra (âm là lõm), nóc. kin: viền kín của khối Fill Duo. */
const hop = ([p, d, t, n], h, kin) => {
  const [x0, y0, x1, y1, r] = kin ? [4.6667, 4.6667, 21.3333, 21.3333, 3.6667] : [3.6667, 3.6667, 20.3333, 20.3333, R], k0 = (K0 * r) / R;
  // Thành: [đầu, cuối, hướng đi, hướng ra, độ phồng].
  const E = [[[x0 + r, y0], [x1 - r, y0], [1, 0], [0, -1], n], [[x1, y0 + r], [x1, y1 - r], [0, 1], [1, 0], p], [[x1 - r, y1], [x0 + r, y1], [-1, 0], [0, 1], d], [[x0, y1 - r], [x0, y0 + r], [0, -1], [-1, 0], t]].map(([a, b, u, w, c]) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 3, v = c / 0.75; return { a, b, u: [u[0] * l + w[0] * v, u[1] * l + w[1] * v], v: [u[0] * l - w[0] * v, u[1] * l - w[1] * v], n: Math.hypot(l, v), c };
  });
  const di = (q, v, k) => [q[0] + v[0] * k, q[1] + v[1] * k], canh = (e) => ["C", di(e.a, e.u, 1), di(e.b, e.v, -1), e.b], cua = (e, f) => ["C", di(e.b, e.v, k0 / e.n), di(f.a, f.u, -k0 / f.n), f.a];
  const dau = (e, k, v) => ({ ...e, [k]: v, n: Math.hypot(...v) }), [T, P, D, L] = E, ra = kin ? [["M", T.a], canh(T), cua(T, P), canh(P), cua(P, D), canh(D), cua(D, L), canh(L), cua(L, T), ["Z"]]
    : [["M", [14.3333, y0 - n]], ["Q", [16.4, y0 - n * 0.3], T.b], cua(dau(T, "v", [x1 - r - 16.4, n * 0.3]), P), canh(P), cua(P, D), canh(D), cua(D, dau(L, "u", [-t * 0.3, 15.8 - y1 + r])), ["Q", [x0 - t * 0.3, 15.8], [x0 - t, 14.3333]]];
  return duongGon(ra.map(([c, ...V]) => [c, ...V.map(([x, y]) => [h > 0 ? x : 24 - x, y])]));
};
export const HINH = { co: [8.3333, 6, 10], canh: [2.3333, 13.6667], mui: [2.3333, 8], duoi: [16.3333, 14.6667], lung: 13.1667 };
/** mui: kênh của mũi; than: như nacUon; hop: kênh của hộp; vach: { doi, day, ben, noc } dãy mốc độ phồng của thành đối diện miệng, đáy, thành bên dưới miệng, nóc. Toạ độ viết như nhìn thấy. */
export const muiHop = (dur, { mui, than, hop: K = {}, vach = {} }, { h = 1, goc = [8.3333, 8], gocHop = [12, 12], sai = 0.42, yen = 0.14, saiHop = 0.34 } = {}) => {
  const U = nacUon(dur, HINH, than, "mui", sai, yen), F = ["doi", "day", "ben", "noc"].map((k) => (vach[k] ? doc("tx", vach[k], dur) : () => 0));
  const V = gomNac(dur, (t) => F.map((f) => f(t)), [0, 0, 0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), "h", saiHop, 0.12), X = ([x, y]) => `${+(h > 0 ? x : 24 - x).toFixed(4)} ${y}`;
  return { nac: U.nac, vach: V.nac, spec: spec(dur, {
    mui: gon({ o: X(goc), ...mui }), hop: gon({ o: X(gocHop), ...K }), ...U.parts, ...Object.fromEntries(Object.entries(somHon(V.parts, dur)).map(([k, v]) => [k, { ...v, up: "hop" }])),
  }, { tron: true }) };
};
/** G: đường gốc của mũi như veUon, thêm hop (viền), hopTo (Fill), khoi (Fill Duo). */
export const veMuiHop = (B, G, h = 1) => {
  const M = veUon(B.nac, HINH, G, h, 2), vien = netNac(B.vach, "h", (k) => hop(k, h)), nen = mo(0.4, mang("hy", G.khoi, 2), ...B.vach.map((k, i) => mang("h" + i, hop(k, h, 1), 2, AN)));
  return { outline: M.outline + net("hy", G.hop) + vien, "outline-duo": M["outline-duo"] + net("hy", G.hop) + vien, fill: M.fill + mang("hy", G.hopTo) + vien, "fill-duo": nen + M["fill-duo"] };
};
// ===== share-left-2 =====
export const GOC = {
  vien: "M8.3333 6V2.3333L2.3333 8l6 5.6667v-3.6667c4.8333 0 8 4.6667 8 4.6667 0 0 0-8.6667-8-8.6667Z",
  nen: "M8.3333 6V2.3333L2.3333 8 8.3333 13.6667V10C13.1667 10 16.3333 14.6667 16.3333 14.6667 16.3333 14.6667 16.3333 6 8.3333 6Z",
  to: "M8.7293 14.5853c.3667-.1587.604-.52.604-.9187v-2.5893c3.684.5733 6.1467 4.1133 6.1733 4.152.1907.2773.5013.436.8267.436.0987 0 .1973-.0147.2947-.0453.4187-.1293.7053-.516.7053-.9547 0-3.1813-1.7027-9.06-8-9.6227V2.3333c0-.3987-.2373-.76-.604-.9187-.3667-.1573-.792-.0813-1.0827.192L1.6467 7.2733c-.2.1893-.3133.452-.3133.7267s.1133.5387.3133.7267l6 5.6667c.2907.2747.716.3507 1.0827.192Z",
  duo: "M7.6467 1.6066C7.9373 1.3333 8.3613 1.2574 8.7293 1.4147 9.096 1.5734 9.3333 1.9346 9.3333 2.3333V5.0439C15.6307 5.6066 17.3333 11.4866 17.3333 14.6667 17.3333 15.1053 17.0467 15.4919 16.628 15.6212 16.5307 15.6505 16.432 15.6667 16.3333 15.6667 16.0093 15.6667 15.6973 15.508 15.5067 15.2307 15.48 15.192 13.016 11.6506 9.3333 11.0786V13.668C9.3333 14.0667 9.096 14.4279 8.7293 14.5865 8.3613 14.7452 7.9373 14.6693 7.6467 14.3947L1.6467 8.728C1.4467 8.5387 1.3333 8.2759 1.3333 8.0013 1.3333 7.7266 1.4467 7.4627 1.6467 7.2747L7.6467 1.6066Z",
  hop: "M14.3333 3.6667h3.3333c1.4733 0 2.6667 1.1933 2.6667 2.6667V17.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667v-3.3333",
  hopTo: "M17.6667 2.6667h-3.3333c-.552 0-1 .448-1 1s.448 1 1 1h3.3333c.9187 0 1.6667.748 1.6667 1.6667V17.6667c0 .9187-.748 1.6667-1.6667 1.6667H6.3333c-.9187 0-1.6667-.748-1.6667-1.6667v-3.3333c0-.552-.448-1-1-1s-1 .448-1 1v3.3333c0 2.0227 1.644 3.6667 3.6667 3.6667H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z",
  khoi: "M4.6667 8.3333V17.6667C4.6667 19.6893 6.3107 21.3333 8.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V8.3333C21.3333 6.3107 19.6893 4.6667 17.6667 4.6667H8.3333C6.3107 4.6667 4.6667 6.3107 4.6667 8.3333Z",
};
const DUR = 950, B = muiHop(DUR, {
  mui: {
    tx: "133.333S 2.2, 383.333L 2.2, 500F -.9, 566.667L -.9, 750S .3, 883.333S 0", ty: "133.333S 1, 383.333L 1, 483.333S -.3, 583.333L -.3, 750S 0",
    r: "133.333S 12, 166.667L 12, 266.667S -13, 300L -13, 400S 8, 500S 0, 950L 0",
  },
  than: { lung: "133.333S 12, 166.667L 12, 266.667S -22, 300L -22, 400S 10, 516.667S 0", duoi: "133.333S 46, 166.667L 46, 266.667S -44, 300L -44, 400S 24, 533.333S -14, 666.667S 6, 800S 0", co: "133.333S -.16, 383.333L -.16, 500S .04, 666.667S 0" },
  vach: {
    doi: "133.333S 1.1, 166.667L 1.1, 266.667S .5, 300L .5, 400S 1.5, 450L 1.5, 550O -.7, 583.333L -.7, 750S .3, 883.333S 0",
    day: "133.333S .3, 166.667L .3, 266.667S 1.5, 300L 1.5, 400S .8, 450L .8, 550O -.7, 583.333L -.7, 750S .3, 883.333S 0",
    ben: "133.333S .3, 166.667L .3, 266.667S 1, 300L 1, 400S .8, 450L .8, 550O -.15, 583.333L -.15, 750S .2, 883.333S 0", noc: "133.333S 1.55, 166.667L 1.55, 266.667S .2, 300L .2, 400S 1, 450L 1, 550O -.5, 583.333L -.5, 750S .2, 883.333S 0",
  },
}, { sai: .6, yen: .22, saiHop: .6 });
export default {
  y: "Mũi tên to kẹt trong hộp chật: lọt lún vào trong, vặn vai lên rồi vặn vai xuống, vặn phía nào thành hộp phồng phía đó, rồi lách tuột được ra ngoài, hộp nhẹ bẫng xẹp lõm vào và phồng lại",
  spec: B.spec, ve: veMuiHop(B, GOC),
};
