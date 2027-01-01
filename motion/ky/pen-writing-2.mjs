import { spec, net } from "./_dung.mjs";
import { cach, yenDong } from "./chats.mjs";
import { MUI, butDi, doanMuc, doc, veButMuc, veDoan, vienBut } from "./pen-writing.mjs";
const YD = 20.3333, YT = 15.6667;
/** Hai nét kéo về phía mình. Dòng cũ luôn co lại ngay trước bút đang lật tới: dòng dưới bị ngòi gom thành giọt mực rồi chính giọt ấy kéo ra nét mới, dòng trên thu hết trước má bút. dai, ngan: lúc kéo nét dưới và nét trên [từ, tới]; lui: đầu mực nằm sau ngòi; ho: dòng cũ cách bút bao nhiêu (tâm tới tâm). */
export const haiNet = (dur, { x, y, r, dai, ngan, lui = 0.5, ho = 2.7, bien }) => {
  const X = doc(dur, x, MUI[0]), V = doc(dur, y, MUI[1]), R = doc(dur, r), op = yenDong(dur), PHAI = 20.3333, GIOT = 0.35;
  const em = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  // Nét mới: từ lúc ngòi chấm tới hết lượt.
  const moi = (dau, [t0, t1]) => { const b0 = X(t0) + lui, a1 = X(t1) + lui, a = (t) => (t < t1 ? Math.min(b0, X(Math.max(t0, t)) + lui) : a1 + (dau - a1) * em(t, t1, t1 + 160)); return { a, b: (t) => Math.max(a(t) + GIOT, b0 + (PHAI - b0) * em(t, t1, t1 + 160)) }; };
  const d = moi(13.3333, dai), sat = (t) => lui + (ho - lui) * Math.min(1, Math.max(0, (PHAI - lui - X(t)) / 6)), da = (t) => Math.max(13.3333, X(t) + sat(t));
  const dd = doanMuc(dur, YD, (t) => (t < dai[0] ? da(t) : d.a(t)), (t) => (t < dai[0] ? Math.max(PHAI, da(t) + GIOT) : d.b(t)), op.dong);
  const n = moi(18, ngan), B = Math.round(dur * 0.06), cu = [];
  for (let i = 0; i <= B; i++) { const t = (dur * i) / B, P = vienBut(X, V, R, t); let a = Math.max(18, cu[i - 1] ?? 0); while (a < PHAI && cach([a, YT], P) < ho) a += 0.05; cu.push(Math.min(PHAI, a)); }
  const ca = (t) => { const k = Math.min(B - 1e-6, (t / dur) * B), i = Math.floor(k); return cu[i] + (cu[i + 1] - cu[i]) * (k - i); }, het = (dur * cu.findIndex((a) => a > PHAI - 1.3)) / B;
  const dt = doanMuc(dur, YT, (t) => (t < ngan[0] ? ca(t) : n.a(t)), (t) => (t < ngan[0] ? Math.max(PHAI, ca(t) + GIOT) : n.b(t)), `0L 0, 1L 1, ${het + 35}L 1, ${het + 36}L 0, ${ngan[0] + 16}L 0, ${ngan[0] + 17}L 1, ${dur - 3}L 1, ${dur - 2}L 0`);
  return { ...butDi(dur, { x: X, y: V, r: R }, bien), yen: { o: "12 12", op: op.yen }, dd, dt: { ...dt, s: `${het}L 1, ${het + 36}S .25, ${het + 90}L .25, ${het + 91}L 1` } };
};
const DUR = 1000;
export default {
  y: "Bút lật sang bên phải gom hai dòng cũ thành một giọt mực, rồi kéo hai nét về phía mình: một nét dài ở dưới, nhấc lên một nét ngắn ở trên, xong lật trở về chỗ",
  spec: spec(DUR, haiNet(DUR, {
    x: "60S -.6, 258S 16.17, 262L 16.17, 415G 9.17, 505G 16.17, 517L 16.17, 595G 13.83, 830S -.3, 950G 0",
    y: "60S 0, 258S 0, 415L 0, 505G -4.6667, 595L -4.6667, 815S .2, 950G 0",
    r: "60S 4, 258S -92, 262L -92, 415G -78, 505G -99, 595G -92, 830S 4, 950G 0",
    dai: [262, 415], ngan: [517, 595],
  }), { tron: true }),
  ve: veButMuc((c) => net("yen", "M13.3333 20.3333H20.3333", c) + net("yen", "M18 15.6667H20.3333", c) + veDoan("dd", YD, c) + veDoan("dt", YT, c)),
};
