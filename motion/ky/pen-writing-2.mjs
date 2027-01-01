import { spec, net } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { MUI, butDi, doanMuc, doc, veButMuc, veDoan } from "./pen-writing.mjs";
const YD = 20.3333, YT = 15.6667;
/** Hai nét kéo về phía mình. quet: hai dòng cũ bị gạt đi [từ, tới]; dai, ngan: lúc kéo nét dưới và nét trên [từ, tới]; lui: đầu mực nằm sau ngòi. Ngòi phải đứng ở đầu nét lúc "từ" và ở cuối nét lúc "tới". */
export const haiNet = (dur, { x, y, r, quet: [q0, q1], dai, ngan, lui = 0.5, bien }) => {
  const X = doc(dur, x, MUI[0]), op = yenDong(dur);
  const net1 = (Y, dau, [t0, t1]) => {
    const b0 = X(t0) + lui, a1 = X(t1) + lui, e = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
    const f = (t) => ((t - q0) / (q1 - q0) > 0 ? Math.min(1, (t - q0) / (q1 - q0)) ** 3 : 0);
    const trai = (t) => (t < q1 + 18 ? dau + (20.3333 - dau) * f(t) : t < t1 ? Math.min(b0, X(Math.max(t0, t)) + lui) : a1 + (dau - a1) * e(t, t1, t1 + 160)), phai = (t) => (t < q1 + 18 ? 20.3333 : b0 + (20.3333 - b0) * e(t, t1, t1 + 160));
    return doanMuc(dur, Y, trai, phai, `0L 0, 1L 1, ${q1 - 1}L 1, ${q1}L 0, ${t0 + 16}L 0, ${t0 + 17}L 1, ${dur - 3}L 1, ${dur - 2}L 0`);
  };
  return { ...butDi(dur, { x: X, y: doc(dur, y, MUI[1]), r: doc(dur, r) }, bien), yen: { o: "12 12", op: op.yen }, dd: net1(YD, 13.3333, dai), dt: net1(YT, 18, ngan) };
};
const DUR = 1000;
export default {
  y: "Bút lật sang bên phải gạt sạch hai dòng cũ, rồi kéo hai nét về phía mình: một nét dài ở dưới, nhấc lên một nét ngắn ở trên, xong lật trở về chỗ",
  spec: spec(DUR, haiNet(DUR, {
    x: "60S -.6, 258S 16.17, 262L 16.17, 415G 9.17, 505G 16.17, 517L 16.17, 595G 13.83, 830S -.3, 950G 0",
    y: "60S 0, 258S 0, 415L 0, 505G -4.6667, 595L -4.6667, 815S .2, 950G 0",
    r: "60S 4, 258S -92, 262L -92, 415G -78, 505G -99, 595G -92, 830S 4, 950G 0",
    quet: [25, 145], dai: [262, 415], ngan: [517, 595],
  }), { tron: true }),
  ve: veButMuc((c) => net("yen", "M13.3333 20.3333H20.3333", c) + net("yen", "M18 15.6667H20.3333", c) + veDoan("dd", YD, c) + veDoan("dt", YT, c)),
};
