import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nacTheo, netNac } from "./redo-2.mjs";
// Hai vạch là hai môi, vẽ sẵn theo nấc mím (nacTheo). mim: 1 là giữa môi cách nhau 0,75, hai khoé cong ra ngoài; âm là môi phồng ra hai phía.
const GIUA = 0.95, so = (n) => +n.toFixed(2), nguoc = (m) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
const moi = (k) => { const [q, x = 0] = `${k}`.split("_").map(Number), m = q * GIUA, e = q > 0 ? -1.5 * q : -0.4 * q, v = m - e, c = (v * v) / 12.5; return { giua: 9.6667 + m, khoe: 9.6667 + e, co: c, x: so(12 + 2 * x) }; };
const net2 = (k) => { const { giua: g, khoe: e, co, x } = moi(k), a = so(3.6667 + co), b = so(20.3333 - co), y = so(2 * g - e); return `M${a} ${so(e)}Q${x} ${y} ${b} ${so(e)}M${a} ${so(24 - e)}Q${x} ${so(24 - y)} ${b} ${so(24 - e)}`; };
const long = (k) => { const { giua: g, khoe: e, co, x } = moi(k), a = so(4 + co), b = so(20 - co), y = so(2 * g - e); return `M${a} ${so(e)}Q${x} ${y} ${b} ${so(e)}V${so(24 - e)}Q${x} ${so(24 - y)} ${a} ${so(24 - e)}Z`; };
/** mim: dãy mốc độ mím; lech: chỗ mím dạt ngang; mui: kênh của mũi trên (ty dương là ấn vào), mũi dưới soi gương; root: cả hình. */
export const mimMoi = (dur, { mim, lech, mui, root }) => {
  const Q = doc("tx", mim, dur), X = lech ? doc("tx", lech, dur) : () => 0, N = nacTheo(dur, (t) => { const q = +(Math.round(Q(t) * 10) / 10).toFixed(1); const x = Math.round(X(t) / 0.75) * 0.75; return q ? `${q}${x ? `_${x}` : ""}` : ""; }, "m");
  const { ty, r, ...k } = mui;
  return { nac: N.nac, spec: spec(dur, { ...(root ? { root } : {}), ...N.parts, tren: { o: "12 4", ty, ...(r ? { r } : {}), ...k }, duoi: { o: "12 20", ty: nguoc(ty), ...(r ? { r } : {}), ...k } }, { tron: true }) };
};
const MT = "m15.3333 2.3333-3.3333 3.3333-3.3333-3.3333", MD = "m8.6667 21.6667 3.3333-3.3333 3.3333 3.3333", V = ["m20.3333 9.6667H3.6667", "m20.3333 14.3333H3.6667"];
const FT = "m11.2195 6.2917c.1895.2369.4765.3749.7805.3749s.5912-.138.7805-.3749l2.6667-3.3333c.2403-.3008.2871-.7116.1204-1.058-.166-.3471-.5169-.5671-.9011-.5671h-5.3333c-.3841 0-.7351.22-.9011.5671-.1667.3464-.1197.7572.1204 1.058l2.6667 3.3333Z", FD = "m12.7805 17.7083c-.3789-.474-1.1823-.474-1.5612 0l-2.6667 3.3333c-.2403.3008-.2871.7116-.1204 1.058.166.3471.5169.5671.9011.5671h5.3333c.3841 0 .7351-.22.9011-.5671.1667-.3464.1197-.7572-.1204-1.058l-2.6667-3.3333Z";
const FV = ["m3.6667 10.6667h16.6667c.5521 0 1-.4479 1-1s-.4479-1-1-1H3.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1Z", "m20.3333 13.3333H3.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1h16.6667c.5521 0 1-.4479 1-1s-.4479-1-1-1Z"];
export const veMoi = (nac) => {
  const dong = (c) => netNac(nac, "m", net2, c), nghi = V.map((d) => net("my", d)).join(""), mui = (c) => net("tren", MT, c) + net("duoi", MD, c);
  return {
    outline: nghi + dong(1) + mui(2), "outline-duo": mo(0.3, mang("my", "m20 14.3333H4v-4.6667h16v4.6667Z", 2), ...nac.map((k, i) => mang("m" + i, long(k), 2, AN))) + nghi + dong(1) + mui(1),
    fill: FV.map((d) => mang("my", d)).join("") + dong(1) + mang("tren", FT, 2) + mang("duoi", FD, 2), "fill-duo": mo(0.4, ...FV.map((d) => mang("my", d, 2)), dong(2)) + mang("tren", FT) + mang("duoi", FD),
  };
};
const DUR = 900, B = mimMoi(DUR, {
  mim: "150L 0, 183.333L 0, 300S 1, 383.333L 1, 466.667O -.7, 600S .2, 733.333S 0", mui: { ty: "133.333S -.6, 183.333F .9, 300S 2.2, 383.333L 2.2, 466.667O -.85, 533.333S -.9, 700S .3, 816.667S 0" },
});
export default {
  y: "Hai vạch là hai môi: hai mũi nhọn lùi nhẹ rồi cùng ấn vào, môi cong mím lại sát nhau còn hai khoé vểnh ra, nín một nhịp rồi môi bật phồng trả, hất hai mũi dội ra, rung nhẹ rồi phẳng",
  spec: B.spec, ve: veMoi(B.nac),
};
