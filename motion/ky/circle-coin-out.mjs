import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { CHAY, ten } from "./arrows-opposite-direction-x.mjs";
import { khuyet, nghiSom, soi } from "./circle-dollar-down.mjs";
import { CUNG, CUNG_TO, DIA9, THOI, THOI_TO, V45 } from "./circle-coin-in.mjs";
const TEN = ["M19.6667 16.3333 23 19.6667 19.6667 23", "M23 19.6667H16.3333"];
const TEN_TO = "m23.7071 18.9596-3.3333-3.3333c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l1.6263 1.6263h-4.2527c-.5521 0-1 .4479-1 1s.4479 1 1 1h4.2527l-1.6263 1.6263c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3.3333-3.3333c.3907-.3907.3907-1.0235 0-1.414Z";
const A = ten("a", [23, 19.6667], [16.3333, 19.6667], [[19.6667, 16.3333], [19.6667, 23]], { them: 2, xoe: true });
// Đồng xu là gối lò xo: trục u chéo về miệng vòng. Mặt trước, mặt sau dời riêng, góc bo giữ nguyên, nét luôn dày 2.
const N = 2.8284, B = 0.6667, K = N - B, c = Math.SQRT1_2, ve = (u, v) => [12 + (u - v) * c, 12 + (u + v) * c];
const canh = [[K, N, -K, N, 90], [-N, K, -N, -K, 180], [-K, -N, K, -N, 270], [N, -K, N, K, 0]];
const X = soi("x", [canh.flatMap(([a, b, d, e], i) => { const g = [45, 135, 225, 315][i], t = [[-K, K], [-K, -K], [K, -K], [K, K]][i]; return [{ tu: ve(a, b), den: ve(d, e) }, { tam: ve(...t), r: B, g: [g + 90, g + 180], n: 2 }]; })], { kin: true });
/** truoc, sau: mặt trước (phía tên) và mặt sau dời dọc trục; no: mỗi bên phình ngang. */
const gang = ({ truoc = 0, sau = 0, no = 0 }) => ([x, y]) => {
  const u = (x - 12 + y - 12) * c, v = (y - 12 - x + 12) * c, k = (w, a, b) => (w > K - 1e-3 ? w + a : w < -K + 1e-3 ? w + b : b + a === 0 && a === 0 ? w : ((w + K) / (2 * K)) * (2 * K + a - b) - K + b);
  return ve(k(u, truoc, sau), k(v, no, -no));
};
export const bung = (dur, { ten: t, vong, xu, khe }) => {
  const g = (f, nghi = 0) => `0L ${nghi}, ` + xu.map(([m, d]) => `${m} ${+f({ truoc: 0, sau: 0, no: 0, ...d }).toFixed(4)}`).join(", ");
  const giua = { o: "12 12", tx: g((d) => ((d.truoc + d.sau) / 2) * c), ty: g((d) => ((d.truoc + d.sau) / 2) * c), r: `0L 45, ${dur}L 45`, sx: g((d) => 1 + (d.truoc - d.sau) / (2 * N), 1), sy: g((d) => 1 + d.no / N, 1) };
  return spec(dur, { ...nghiSom(dur), ...V45.di(dur, vong), ...A.di(dur, t), ...X.di(dur, xu.map(([m, d]) => [m, gang(d)])), lo: giua, xg: { ...giua, ...CHAY(dur) }, kh: { o: "12 12", ...khe } }, { tron: true });
};
const O_VUONG = "M9.1716 9.1716h5.6568v5.6568h-5.6568Z";
export default {
  y: "Mũi tên bị ấn lùi vào miệng vòng, đuôi ép đồng xu bẹp lại như gối lò xo, rồi xu bung phình ra hất tên vọt ra ngoài, vòng giật lùi về góc đối diện",
  spec: bung(920, {
    ten: {
      mui: "235S -4, 290L -4, 395S -.2, 470L -.2, 620S -.6, 840G -.13, 885G 0",
      duoi: "235S -4, 290L -4, 395S .9, 470L 1, 620S -.6, 840G -.13, 885G 0",
      xoe: "235S 3, 290L 3, 395S -6, 470S 4, 620S 0, 840G 0",
      ty: "235S -1.9, 290L -1.9, 395S -.42, 480L -.42, 620S -.13, 840L -.13, 885G 0",
    },
    khe: { tx: "235S -2.6, 290L -2.6, 395S 0", ty: "235S -1.2, 290L -1.2, 395S 0" },
    xu: [["110L", {}], ["235S", { truoc: -2, sau: -0.5, no: 0.5 }], ["290L", { truoc: -2, sau: -0.5, no: 0.5 }], ["400S", { truoc: 1.9, sau: 0.5, no: -0.1 }], ["450L", { truoc: 1.9, sau: 0.7, no: -0.1 }], ["690S", { truoc: -0.25, sau: -0.1, no: 0.1 }], ["840G", {}]],
    vong: { he: "300L 0, 400S 7, 470L 7, 700S -1.5, 840G 0", dat: "150L 0, 250S .5, 300L .5, 400S 1.6, 450L 1.6, 700S -.25, 840G 0" },
  }),
  ve: {
    outline: TEN.map((d) => net("yen", d, 2)).join("") + A.net(2) + net("yen", CUNG) + V45.net(1) + net("yen", THOI) + X.net(1),
    "outline-duo": khoet(khuyet(TEN.join(""), true) + `<path data-part="lo" fill="#000" d="${O_VUONG}"/>`, mang("vg", DIA9, 2, 'opacity=".3"'), "n") + net("yen", CUNG) + V45.net(1) + TEN.map((d) => net("yen", d)).join("") + A.net(1) + net("yen", THOI) + X.net(1),
    fill: mang("yen", CUNG_TO) + V45.net(1) + mang("yen", TEN_TO, 2) + A.net(2) + mang("yen", THOI_TO) + X.net(1) + mang("xg", O_VUONG, 1, AN),
    "fill-duo": mo(0.4, mang("yen", CUNG_TO, 2) + V45.net(2)) + mang("yen", TEN_TO) + A.net(1) + mang("yen", THOI_TO) + X.net(1) + mang("xg", O_VUONG, 1, AN),
  },
};
