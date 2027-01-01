import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== Dùng chung cho pict-in-pict-*: khung hở một góc, cửa sổ nhỏ ở góc hở, mũi tên chéo chỉ vào nó =====
// Hình viết theo toạ độ góc: a là cách cạnh đứng của góc hở, b là cách cạnh ngang (tim nét), góc nào cũng cùng một bộ số; mốc x, y, độ thì theo màn hình.
// Mọi kênh của các mảnh nối nhau là đúng dãy mốc viết tay nhân hệ số, nên mảnh không bao giờ lệch nhau và dữ liệu nhẹ.
const so = (n) => +n.toFixed(3), K = 0.5525, R = 2.6667, W = 7.3333, D = 16.6667, NOI = 9, C2 = Math.SQRT2;
export const nhan = (m, k, c = 0) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(x * k + c));
/** Điểm trên màn hình của toạ độ góc. G: [-1 trái | 1 phải, -1 trên | 1 dưới]. */
const cho = ([h, v]) => (a, b) => [h < 0 ? 3.6667 + a : 20.3333 - a, v < 0 ? 3.6667 + b : 20.3333 - b];
const P = (G, le = 3) => { const f = cho(G); return (a, b) => f(a, b).map((n) => +n.toFixed(le)).join(" "); };
const TEN = { chop: 9.3333, canh: 13.3333, dai: 3.6667 * C2, daid: 4.3333 * C2, them: 3 };
// Hai nửa khung cùng đi từ giữa cung ở góc xa (mối nối nằm trên cung thì không thấy dày lên), mỗi nửa dài ngắn ở đầu hở; THEM là đoạn được mọc quá đầu nghỉ.
const DC = 7, TC = DC + NOI, THEM = 3, CUNG = (Math.PI / 2) * R, L = CUNG / 2 + 11.3333 + CUNG + 3.3333;
/**
 * Bộ phận. cua: { o, tx, ty, r } cả cửa sổ nhỏ; rong, cao: cửa sổ nhỏ to thêm theo ngang, dọc, mọc từ góc của khung (nhỏ nhất -1,7), nét luôn dày 2, góc bo không méo;
 * heDoc, heNgang: hai đầu hở của khung (trên cạnh đứng, trên cạnh ngang) lùi ra xa góc bao nhiêu, mặc định đi đúng theo cao, rong nên khe giữ nguyên;
 * ten: { x, y, r, cup, ngan }: mũi tên dời, nghiêng quanh chóp, hai cánh cụp, thân ngắn đi; khung: { tx, ty, r, o } cả khung; tam: { o, sx, sy, tx, ty } tấm nền Fill Duo phồng, lõm; root.
 */
export const pip = (dur, G, { cua, rong, cao, heDoc = cao, heNgang = rong, ten = {}, khung, tam, root }) => {
  const [h, v] = G, p = P(G), op = hienDong(dur), up = cua ? { up: "cua" } : {}, canh = (e) => { const d = so((1 - 2 / TC) / 1.01); return e ? `0L ${d}, ${nhan(e, -1 / TC / 1.01, d)}` : `0L ${d}, ${dur}L ${d}`; }, X = nhan(rong, -h), Y = nhan(cao, -v), o = { yen: yenNghi(dur) };
  if (root) o.root = root;
  if (cua) o.cua = gon(cua);
  const [ta, tb] = rong || cao ? luc(dur, rong, cao) : [0, 0], dau0 = ta > 150, cuoi0 = tb < dur - 150;
  const ghep = `${dau0 ? `${ta - 1}L 0, ${ta}L 1` : "0L 0, 1L 1"}, ${cuoi0 ? `${tb}L 1, ${tb + 1}L 0` : `${dur - 3}L 1, ${dur - 2}L 0`}`;
  const lien = `0L 0, ${dau0 ? `1L 1, ${ta}L 1, ${ta + 1}L 0` : ""}${cuoi0 ? `${dau0 ? ", " : ""}${tb - 1}L 0, ${tb}L 1, ${dur - 3}L 1, ${dur - 2}L 0` : ""}`;
  const m = (n, a, b, k, hien = ghep) => { o[n] = gon({ o: p(a, b), ...up, ...k, op: hien }); };
  if (!rong && !cao) m("cn", 0, 0, {}, op);
  else {
  // Lúc chỉ dời, xoay thì hiện một hình liền nét; lúc đổi cỡ mới đổi sang các mảnh ghép.
  if (dau0 || cuoi0) m("cn", 0, 0, {}, lien);
  m("g0", 0, 0, {}); m("g1", W, 0, { tx: X }); m("g2", 0, W, { ty: Y }); m("g3", W, W, { tx: X, ty: Y });
  // Bốn cạnh: nét thẳng dài ngắn bằng d, hai đầu tròn chìm trong cung ở góc.
  const dx = canh(rong), dy = canh(cao);
  m("e0", R, 0, { d: dx }); m("e1", R, W, { d: dx, ty: Y }); m("e2", 0, R, { d: dy }); m("e3", W, R, { d: dy, tx: X });
  m("ruot", 0, 0, { sx: nhan(rong, 1 / W, 1), sy: nhan(cao, 1 / W, 1) });
  }
  const uk = khung ? { up: "khung" } : {}; if (khung) o.khung = gon({ o: "12 12", ...khung });
  const dau = (n, l, e) => { const T = l + THEM + NOI, d = so((1 - l / T) / 1.01); o[n] = { o: "12 12", ...uk, d: e ? `0L ${d}, ${nhan(e, 1 / T / 1.01, d)}` : `0L ${d}, ${dur}L ${d}`, op }; };
  if (heDoc || heNgang) { dau("k1", L, heDoc); dau("k2", L, heNgang); } else o.kd = { o: "12 12", ...uk, op };
  o.tam = khung && !tam ? { o: "12 12", up: "khung" } : gon({ o: "12 12", ...khung, ...tam }); if (Object.keys(o.tam).length < 2) o.tam.tx = `0L 0, ${dur}L 0`;
  const ct = p(TEN.chop, TEN.chop), ut = ten.x || ten.y || ten.r ? { up: "ten" } : {};
  if (ut.up) o.ten = gon({ o: ct, tx: ten.x, ty: ten.y, r: ten.r });
  // Cánh thứ nhất nằm ngang, cánh thứ hai đứng; cụp là cùng khép về thân chéo.
  const dc = so(NOI / (4 + NOI) / 1.01);
  for (const [n, k] of [["ca", h * v], ["cb", -h * v]]) o[n] = gon({ o: ct, ...ut, r: nhan(ten.cup, k), d: `0L ${dc}, ${dur}L ${dc}`, op });
  for (const [n, l] of [["ct", TEN.dai], ["cd", TEN.daid]]) { const T = l + TEN.them + NOI, d = so((1 - l / T) / 1.01); o[n] = { o: ct, ...ut, d: ten.ngan ? `0L ${d}, ${nhan(ten.ngan, 1 / T / 1.01, d)}` : `0L ${d}, ${dur}L ${d}`, op }; }
  return o;
};
/** Khoảng thời gian cửa sổ đổi cỡ: từ lúc rời 0 đến lúc về 0. */
const luc = (dur, ...m) => { let a = dur, b = 0; for (const e of m) { if (!e) continue; const v = [[0, 0], ...e.split(",").map((x) => { const [, t, g] = x.match(/([\d.]+)\D+?(-?[\d.]+)\s*$/); return [+t, +g]; })]; a = Math.min(a, v[v.findIndex((x) => x[1]) - 1][0]); b = Math.max(b, v[v.findLastIndex((x) => x[1]) + 1][0]); } return [a, b]; };
/** Tên bộ phận để đo khe. */
export const BP = { cua: "cn,g0,g1,g2,g3,e0,e1,e2,e3,ruot", khung: "kd,k1,k2", ten: "ca,cb,ct,cd" };
/** Bốn style. coGian: cửa sổ nhỏ có đổi cỡ (rong, cao); hep: đầu khung có lùi, mọc (heDoc, heNgang). Không có thì mỗi thứ là một nét liền. lien: kèm cửa sổ liền nét cho lúc không đổi cỡ (chỉ có ích khi trước, sau lúc đổi cỡ còn hơn 150 ms). */
export const vePip = (G, { coGian = true, hep = coGian, lien = !coGian } = {}) => {
  const p = P(G), p2 = P(G, 2), q = (a, b, c, d, e, f) => `C${p(a, b)} ${p(c, d)} ${p(e, f)}`;
  // Hình chữ nhật bo góc, cạnh trong khoảng [u, w], bán kính r.
  const o = (u, w, r) => { const k = r * (1 - K); return `M${p(u + r, u)}L${p(w - r, u)}${q(w - k, u, w, u + k, w, u + r)}L${p(w, w - r)}${q(w, w - k, w - k, w, w - r, w)}L${p(u + r, w)}${q(u + k, w, u, w - k, u, w - r)}L${p(u, u + r)}${q(u, u + k, u + k, u, u + r, u)}Z`; };
  const k = R * (1 - K), H = D - R + R * Math.SQRT1_2, N = R * 0.5 * K;
  const nua = (b, f = (x, y) => p(x, y)) => { const e = N * Math.SQRT1_2; return `M${f(H, H)}C${f(H - e, H + e)} ${f(D - R + N, D)} ${f(D - R, D)}L${f(R, D)}C${f(k, D)} ${f(0, D - k)} ${f(0, D - R)}L${f(0, b)}L${f(NOI, b)}`; };
  const nua2 = (a) => `L${p(D - R, D)}${q(D - k, D, D, D - k, D, D - R)}L${p(D, R)}${q(D, k, D - k, 0, D - R, 0)}L${p(a, 0)}`;
  const HO = 10.6667, kYen = `M${p(0, HO)}L${p(0, D - R)}${q(0, D - k, k, D, R, D)}${nua2(HO)}`, E = 0.7, V = 0.55, Q = 0.1;
  const khung = (c) => net("yen", kYen, c) + (hep ? "" : net("kd", kYen, c, AN)) + (!hep ? "" : net("k1", nua(HO - THEM), c, AN) + net("k2", nua(HO - THEM, (x, y) => p(y, x)), c, AN));
  // Cung ở góc thứ i: cùng một hình lật theo trục, mảng đặc dày 2. Chồng đủ bề rộng chỉ Q, phần mộng còn lại hẹp hơn nét: xoay vẫn kín khe mà mép nét không bị đậm hai lần thành gợn.
  const cung = (n, x, y, c, dac) => { const f = (a, b) => p2(x ? W - a : a, y ? W - b : b), z = (a, b, c, d, e, g) => `C${f(a, b)} ${f(c, d)} ${f(e, g)}`, r1 = R + 1, r2 = R - 1, k1 = r1 * (1 - K) - 1, k2 = 1 + r2 * (1 - K); return mang(n, `M${f(R + Q, -1)}L${f(R, -1)}${z(k1, -1, -1, k1, -1, R)}L${f(-1, R + Q)}L${f(-V, R + Q)}L${f(-V, R + E)}${dac ? `L${f(R + E, R + E)}` : `L${f(V, R + E)}L${f(V, R + Q)}L${f(1, R + Q)}L${f(1, R)}${z(1, k2, k2, 1, R, 1)}L${f(R + Q, 1)}L${f(R + Q, V)}L${f(R + E, V)}`}L${f(R + E, -V)}L${f(R + Q, -V)}Z`, c, AN); };
  const thanh = (n, a, b, ngang, c) => net(n, `M${p(a, b)}L${ngang ? p(a + DC, b) : p(a, b + DC)}L${ngang ? p(a + DC, b + NOI) : p(a + NOI, b + DC)}`, c, AN).replace('linecap="round"', 'linecap="butt"');
  const vien = (c, dac) => cung("g0", 0, 0, c, dac) + cung("g1", 1, 0, c, dac) + cung("g2", 0, 1, c, dac) + cung("g3", 1, 1, c, dac) + thanh("e0", R, 0, 1, c) + thanh("e1", R, W, 1, c) + thanh("e2", 0, R, 0, c) + thanh("e3", W, R, 0, c);
  const ruot = o(0, W, R), to = o(-1, W + 1, R + 1), net_ = (c) => net("yen", ruot, c) + (coGian ? vien(c) : "") + (lien ? net("cn", ruot, c, AN) : ""), dac = (c) => mang("yen", to, c) + (coGian ? mang("ruot", ruot, c, AN) + vien(c, 1) : "") + (lien ? mang("cn", to, c, AN) : "");
  const t = TEN.chop, w = TEN.canh, u = (x) => t + x / C2, than = (n, l, c) => { const z = u(l + TEN.them); return net(n, `M${p(t, t)}L${p(z, z)}L${p(z + NOI / C2, z - NOI / C2)}`, c, AN); };
  const ten = (c, l = TEN.dai, n = "ct") => net("yen", `M${p(t, w)}L${p(t, t)}L${p(w, t)}`, c) + net("yen", `M${p(t, t)}L${p(u(l), u(l))}`, c) + net("ca", `M${p(t, t)}L${p(w, t)}L${p(w, t + NOI)}`, c, AN) + net("cb", `M${p(t, t)}L${p(t, w)}L${p(t + NOI, w)}`, c, AN) + than(n, l, c);
  return {
    outline: khung(1) + net_(2) + ten(2), "outline-duo": mo(0.3, mang("yen", ruot, 2), ...(coGian ? ["ruot"] : []).concat(lien ? ["cn"] : []).map((n) => mang(n, ruot, 2, AN))) + khung(1) + net_(1) + ten(1),
    fill: khung(1) + dac(2) + ten(2), "fill-duo": mo(0.4, mang("tam", o(-1, D + 1, R + 1), 2)) + dac(1) + ten(1, TEN.daid, "cd"),
  };
};
// ===== pict-in-pict-bottom-left =====
export const G = [-1, 1];
const DUR = 950;
export default {
  y: "Cửa sổ nhỏ đòi lớn: rướn cao lên lấn cạnh trái, rồi bè ngang ra lấn cạnh đáy, đầu khung phải rụt lại nhường chỗ, mũi tên bị xô giạt từng nhịp, rồi mũi tên dập chéo một phát ép nó xẹp về góc, hai đầu khung vươn theo lấy lại chỗ",
  spec: spec(DUR, pip(DUR, G, {
    cao: "100S -.7, 250G 3.9, 283.33L 3.9, 383.33G -1, 466.67L -1, 566.67F -1.65, 633.33L -1.65, 766.67G .5, 883.33G 0",
    rong: "100S .3, 250G -.9, 300L -.9, 416.67G 3.5, 466.67L 3.5, 566.67F -1.65, 633.33L -1.65, 766.67G .5, 883.33G 0",
    ten: {
      x: "100S 0, 250G .5, 300L .5, 416.67G .3, 466.67L .3, 566.67F -2.3, 633.33L -2.3, 766.67G .5, 883.33G 0", y: "100S 0, 250G .2, 283.33L .2, 366.67G -.55, 466.67L -.6, 566.67F 2.3, 633.33L 2.3, 766.67G -.5, 883.33G 0",
      r: "100S 0, 250G 4, 300L 4, 416.67G -5, 466.67L -5, 566.67F 0", ngan: "250L 0, 433.33G 1, 466.67L 1, 566.67F -.9, 633.33L -.9, 766.67G .5, 883.33G 0", cup: "466.67L 0, 566.67F 8, 616.67O -6, 750G 0",
    },
    tam: { o: "2.6667 21.3333", sx: "100S 1, 250G .965, 283.33L .965, 416.67G 1.07, 466.67L 1.07, 566.67F .96, 633.33L .96, 766.67G 1.015, 883.33G 1", sy: "100S .98, 250G 1.07, 283.33L 1.07, 416.67G .965, 466.67L .965, 566.67F .96, 633.33L .96, 766.67G 1.015, 883.33G 1" },
  }), { tron: true }),
  ve: vePip(G),
};
