import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
// Lúc nghỉ, lấy đà và lắng là thân liền đúng hình gốc. Lúc quay thì đổi sang thân ghép từ các đoạn nét chỉ dời và xoay (không co bề dày), nên nét luôn dày 2 dù thân hẹp tới đâu.
const tron = (y, r) => `M12 ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const THAN = "M16.7933 15.0133 15.24 10.096C15.0867 9.6093 14.6747 9.256 14.1707 9.176 13.5387 9.076 12.808 9.004 12 9.004 11.3893 9.004 10.6547 9.044 9.832 9.1747 9.3333 9.2533 8.916 9.6 8.7627 10.0813 8.4013 11.224 7.7027 13.4373 7.2027 15.02 7.0893 15.3773 7.2933 15.7507 7.6533 15.8547L9.3307 16.3333 9.6 21.7333C9.636 22.4427 10.2213 23 10.932 23H13.0627C13.7733 23 14.3587 22.4427 14.3947 21.7333L14.664 16.3333 16.3387 15.8547C16.7 15.752 16.904 15.3707 16.7907 15.0133H16.7933Z", THANT = "M15.9831 9.1292C15.7151 8.2785 15.0004 7.6625 14.1164 7.5212 12.5804 7.2785 11.3929 7.2931 9.8636 7.5358 8.9783 7.6745 8.2636 8.2851 7.9969 9.1291L6.2514 14.7185C6.1141 15.1505 6.1567 15.6079 6.3701 16.0039 6.5847 16.4025 6.9434 16.6905 7.3807 16.8159L8.3701 17.0985 8.6047 21.7825C8.6661 23.0265 9.6901 23.9999 10.9354 23.9999H13.0661C14.3113 23.9999 15.334 23.0265 15.3967 21.7825L15.6313 17.0972 16.6167 16.8159C17.054 16.6919 17.4127 16.4025 17.6273 16.0025 17.8433 15.6025 17.886 15.1439 17.7487 14.7105L15.9831 9.1292Z";
const R = Math.PI / 180, DAT = 23, nl = (a, b, p) => a + (b - a) * p;
// Nửa thân phải, tính từ trục x 12: vai (cung), bàn tay (cung), hông, bàn chân (cung). Nửa trái soi gương.
const B = [2.1707, 9.176], C = [3.24, 10.096], D = [4.7933, 15.0133], E = [4.3387, 15.8547], H = [2.664, 16.3333], G = [2.3947, 21.7333], I = [1.0627, 23];
const dai = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), L = { tay: dai(C, D), nach: dai(E, H), chan: dai(H, G) };
/** Quay một vòng quanh trục dọc. goc: góc quay theo mốc (dương là mặt hướng sang phải); nhun: tx, ty, sy, s của cả người; doi: [ms đổi sang thân ghép, ms đổi về]; nga: trục chao khi quay. Nhìn nghiêng: phía ngực phẳng, mũi chân nhô ra trước, tay phía lưng văng ra sau và thấp xuống. */
export const quay = (dur, goc, nhun, { doi: [t1, t2], nga = 3, dauDua = 0.9, dauLun = 0.4 }) => {
  const m = (k, v) => doc(k, v, dur), g = m("r", goc), tx = m("tx", nhun.tx), ty = m("ty", nhun.ty), sy = m("sy", nhun.sy), s = m("s", nhun.s ?? "0L 1");
  const the = (t) => { const sn = Math.sin(g(t) * R), r = nga * sn * R, S = s(t), Y = S * sy(t), X = S * (1 + (1 - sy(t)) * 0.4); return { sn, r, S, p: (x, y) => { const a = x * X, b = (y - DAT) * Y; return [12 + tx(t) + a * Math.cos(r) - b * Math.sin(r), DAT + ty(t) + a * Math.sin(r) + b * Math.cos(r)]; }, X, Y }; };
  // Vị trí các điểm của một nửa thân (h = 1 phải, -1 trái) trong hệ trục thân.
  const nua = (t, h) => {
    const { sn, r, p } = the(t), q = sn * sn, truoc = sn * h > 0;
    const dx = nl(0, 1.5, q), tay = [nl(D[0], truoc ? 2.3 : 3.5, q), D[1] + q * (truoc ? 0 : 0.5)], hong = [nl(H[0], 1.3, q), H[1]], chan = nl(G[0], truoc ? 1.95 : 1.2, q);
    // Cung là mảnh cứng: đặt theo điểm đầu rồi tính điểm cuối, đoạn thẳng nối đúng hai đầu cung nên không hở.
    const cung = (a, x, y) => { const [u, v] = p(h * x, y), w = (b) => { const ox = h * (b[0] - a[0]), oy = b[1] - a[1]; return [u + ox * Math.cos(r) - oy * Math.sin(r), v + ox * Math.sin(r) + oy * Math.cos(r)]; }; return { tx: u - 12 - h * a[0], ty: v - a[1], r: r / R, w }; };
    const vai = cung(B, B[0] - dx, B[1]), ban = cung(D, tay[0], tay[1]), goi = cung(I, chan - (G[0] - I[0]), I[1]);
    return { vai, ban, goi, B: vai.w(B), C: vai.w(C), D: ban.w(D), E: ban.w(E), H: p(h * hong[0], hong[1]), G: goi.w(G), I: goi.w(I), tay, hong };
  };
  const noi = (a, b, l, u, v) => ({ tx: a[0] - u, ty: a[1] - v, r: Math.atan2(b[1] - a[1], b[0] - a[0]) / R, sx: Math.max(0.02, dai(a, b) / l) });
  const hien = `0L 0, ${t1}L 0, ${t1 + 1}L 1, ${t2}L 1, ${t2 + 1}L 0`, an = `0L 1, ${t1}L 1, ${t1 + 1}L 0, ${t2}L 0, ${t2 + 1}L 1`;
  const lam = (o, f) => ({ ...khung(dur, o, undefined, f), op: hien }), ma = (t, y, sx, xien) => { const v = the(t), c = Math.cos(v.r), n = Math.sin(v.r), a = [v.X * sx, 0], b = [v.X * xien, v.Y], [x1, y1] = v.p(0, y); return { tx: x1 - 12, ty: y1 - y, ...tach(a[0] * c - a[1] * n, a[0] * n + a[1] * c, b[0] * c - b[1] * n, b[0] * n + b[1] * c) }; };
  const bp = {
    yen: { ...khung(dur, `12 ${DAT}`, undefined, (t) => { const v = the(t), [x, y] = v.p(0, DAT); return { tx: x - 12, ty: y - DAT, r: v.r / R, sx: v.X, sy: v.Y }; }), op: an },
    dinh: lam("12 9.004", (t) => { const a = nua(t, -1).B, b = nua(t, 1).B; return { tx: (a[0] + b[0]) / 2 - 12, ty: (a[1] + b[1]) / 2 - 9.09, r: Math.atan2(b[1] - a[1], b[0] - a[0]) / R, sx: dai(a, b) / (2 * B[0]) }; }),
    de: lam("12 23", (t) => { const a = nua(t, -1).I, b = nua(t, 1).I; return { tx: (a[0] + b[0]) / 2 - 12, ty: (a[1] + b[1]) / 2 - 23, r: Math.atan2(b[1] - a[1], b[0] - a[0]) / R, sx: Math.max(0.02, dai(a, b) / (2 * I[0])) }; }),
    loi: lam("12 9.2", (t) => { const a = nua(t, -1), b = nua(t, 1); return ma(t, 9.2, (a.tay[0] + b.tay[0]) / 2 / D[0], (b.tay[0] - a.tay[0]) / 2 / 5.8); }),
    loic: lam("12 15", (t) => ma(t, 15, nua(t, 1).hong[0] / H[0], 0)),
    dau: khung(dur, "12 3.3333", undefined, (t) => { const v = the(t), [x, y] = v.p(0, 9.004); return { tx: x - 12 + dauDua * v.sn - 5.67 * v.S * Math.sin(-v.r) * -1, ty: y - 9.004 + 5.67 * (1 - v.S) + dauLun * Math.max(0, 1 - sy(t)) * 5, s: v.S }; }),
  };
  for (const [h, k] of [[1, "p"], [-1, "t"]]) {
    const cg = (n, a) => lam(`${12 + h * a[0]} ${a[1]}`, (t) => { const { tx, ty, r } = nua(t, h)[n]; return { tx, ty, r }; });
    bp[`vai${k}`] = cg("vai", B); bp[`ban${k}`] = cg("ban", D); bp[`goi${k}`] = cg("goi", I);
    bp[`tay${k}`] = lam("12 10", (t) => { const n = nua(t, h); return noi(n.C, n.D, L.tay, 12, 10); });
    bp[`nach${k}`] = lam("12 16", (t) => { const n = nua(t, h); return noi(n.E, n.H, L.nach, 12, 16); });
    bp[`chan${k}`] = lam("12 16", (t) => { const n = nua(t, h); return noi(n.H, n.G, L.chan, 12, 16); });
  }
  return bp;
};
// Các mảnh của thân ghép. Bản tô: vai cao hơn 0,66, thêm lõi lấp trong.
const guong = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+(24 - x).toFixed(4)} ${y}`);
const BAN = "M16.7933 15.0133C16.904 15.3707 16.7 15.752 16.3387 15.8547", GOI = "M13.0627 23C13.7733 23 14.3587 22.4427 14.3947 21.7333";
const ghep = (to, c) => {
  const n = (p, d) => net(p, d, c, AN), VAI = to ? "M13.95 8.5C14.5 8.6 14.9 8.95 15.03 9.43" : "M14.1707 9.176C14.6747 9.256 15.0867 9.6093 15.24 10.096", y = to ? 8.42 : 9.09, x = to ? 10 : 9.8293;
  return n("dinh", `M${x} ${y}Q12 ${y - 0.17} ${24 - x} ${y}`) + n("de", "M10.9373 23H13.0627") + ["p", "t"].map((k) => { const g = k === "p" ? (d) => d : guong; return n(`vai${k}`, g(VAI)) + n(`ban${k}`, g(BAN)) + n(`goi${k}`, g(GOI)) + n(`tay${k}`, `M${to ? 11.3 : 12} 10H${12 + L.tay}`) + n(`nach${k}`, `M12 16H${12 + L.nach}`) + n(`chan${k}`, `M12 16H${12 + L.chan}`); }).join("") + (to ? mang("loi", "M10 7.9H14L15.1 9.3L16.65 15.8H7.35L8.9 9.3Z", c, AN) + mang("loic", "M8.8 14H15.2V21.5L14.3 23H9.7L8.8 21.5Z", c, AN) : "");
};
export default {
  y: "Người lùi sang trái vặn mình lấy đà rồi kiễng lên xoay một vòng: thấy nghiêng mặt sang phải, thấy lưng, thấy nghiêng mặt sang trái, tay phía sau văng theo, dừng nhìn thẳng và nhún gối cho vững",
  spec: spec(940, quay(940, "14L 0, 160O -30, 210L -30, 640S 372, 760G 360", { tx: "160O -2.4, 210L -2.4, 620S .8, 780G 0", ty: "70O -.2, 190L -.2, 400O -1.5, 480L -1.5, 640S -.2, 770G -.06, 860G 0", sy: "160O .92, 330G 1, 630L 1, 710O .94, 850G 1", s: "160O .92, 640L .92, 860G 1" }, { doi: [10.5, 790.5] }), { tron: true }),
  ve: {
    outline: net("yen", THAN) + ghep(false, 1) + net("dau", tron(3.3333, 2.3333), 2),
    "outline-duo": mang("dau", tron(3.3333, 2.3333), 2, 'opacity=".3"') + net("yen", THAN) + ghep(false, 1) + net("dau", tron(3.3333, 2.3333)),
    fill: mang("yen", THANT) + ghep(true, 1) + mang("dau", tron(3, 3), 2),
    "fill-duo": mo(0.4, mang("yen", THANT, 2), ghep(true, 2)) + mang("dau", tron(3, 3)),
  },
};
