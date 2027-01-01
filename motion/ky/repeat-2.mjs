import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho repeat-once: khúc dây dài ngắn tuỳ ý chạy trên ray khung chữ nhật bo góc, xuôi kim đồng hồ. =====
// Ray chia bốn mảnh đứng yên, mối nối nằm giữa bốn cung góc; mỗi mảnh ngắn hơn khúc dây nên lúc nào cũng chỉ hiện phần đầu (d dương) hoặc phần cuối (d âm), nét luôn dày 2, không có khớp.
const so = (n) => +n.toFixed(4), so2 = (n) => +n.toFixed(2), RAD = Math.PI / 180, R = 2.6667, Q = (Math.PI / 2) * R, W = 12.6667, H = 7.3333;
/** Một vòng ray dài bao nhiêu. */
export const VONG = 2 * (W + H) + 4 * Q;
// Từng đoạn thẳng rồi cung: [dài, điểm đầu, hướng]; s = 0 ở đầu trái cạnh trên.
const DOAN = [[W, 5.6667, 5.6667, 0], [H, 21, 8.3333, 90], [W, 18.3333, 18.3333, 180], [H, 3, 15.6667, 270]];
/** Điểm trên ray ở quãng s (ngoài một vòng thì hướng cộng dồn): [x, y, hướng độ]. */
export const diem = (s) => {
  const v = Math.floor(s / VONG); let u = s - v * VONG;
  for (const [l, x, y, g] of DOAN) {
    const c = Math.cos(g * RAD), n = Math.sin(g * RAD);
    if (u <= l) return [x + c * u, y + n * u, g + v * 360];
    u -= l;
    if (u <= Q + 1e-9) { const a = u / R, p = R * Math.sin(a), q = R * (1 - Math.cos(a)); return [x + c * (l + p) - n * q, y + n * (l + p) + c * q, g + (u / Q) * 90 + v * 360]; }
    u -= Q;
  }
};
const P = (s) => { const [x, y] = diem(s); return `${so2(x)} ${so2(y)}`; };
// Cung viết bằng điểm cách nhau 9 độ: Chromium duỗi mỗi khúc cung có nét đứt thành đoạn thẳng, khúc to thì góc bo lộ cạnh.
const nua = (s) => "L" + Array.from({ length: 5 }, (_, i) => P(s + ((i + 1) * Q) / 10)).join(" ");
const MANH = []; for (let i = 0, s = -Q / 2; i < 4; i++) { const l = i % 2 ? H : W; MANH.push({ a: s, dai: l + Q, d: `M${P(s)}${nua(s)}L${P(s + Q / 2 + l)}${nua(s + Q / 2 + l)}` }); s += l + Q; }
/** Bốn mảnh ray của một khúc dây tên `ten`: duoi(t), dau(t) là quãng của hai đầu (đi xuôi, khúc dây dài từ 16,9 đến 45). nut: các mốc nên giữ. */
export const khucRay = (dur, ten, duoi, dau, nut = [], up) => {
  const op0 = hienDong(dur), T = Array.from({ length: Math.round(dur * 4) + 1 }, (_, i) => i / 4);
  return Object.fromEntries(MANH.map(({ a, dai }, i) => {
    // Phần hiện của mảnh ở lúc t: 1 - d ở đầu mảnh, hoặc 1 + d ở cuối mảnh. Giữa hai lần hiện thì đổi dấu d, lúc đó tắt op.
    const f = (t) => { const u = duoi(t) - a, v = dau(t) - a, k = Math.floor(v / VONG), x = v - k * VONG, y = u - k * VONG; if (x < dai) return y >= 0 ? NaN : 1 - x / dai; return y <= 0 ? 0 : y < dai ? -y / dai : x - y > VONG ? 0 : 2; };
    const g = T.map(f), moc = [], che = [];
    for (let j = 1; j < T.length; j++) { const an = (x) => x === 2, tron = (x) => x === 0; if (an(g[j]) !== an(g[j - 1]) || tron(g[j]) !== tron(g[j - 1])) moc.push(T[j]); }
    if (g.some(Number.isNaN)) throw Error(`${ten}${i}: khúc dây ngắn hơn mảnh ray`);
    for (let j = 0; j < T.length; ) { if (g[j] !== 2) { j++; continue; } let e = j; while (e < T.length && g[e] === 2) e++; che.push([T[j], T[Math.min(e, T.length - 1)], e < T.length ? Math.sign(g[e]) : 0, j ? Math.sign(g[j - 1]) : 0]); j = e; }
    const doi = che.map(([x, y]) => so2((x + y) / 2)), d = (t) => { const j = che.findIndex(([x, y]) => t > x - 0.3 && t < y + 0.3); if (j < 0 || f(t) !== 2) return f(t) / 1.01; const [, , sau, truoc] = che[j]; return t <= doi[j] ? truoc || sau : sau || truoc; };
    const D = gonMoc(d, dur, 0.0035, [...nut, ...moc, ...che.flatMap(([x, y]) => [x, y]), ...doi.flatMap((t) => [t, t + 1.6])], 0, 4);
    // Bật tắt op ở hai mốc xa chỗ đổi dấu để không khung nào thấy nét chớp.
    const op = che.length ? op0.replace(`, ${dur - 3}L`, che.map(([, , s, t], j) => (s && t && s !== t ? `, ${doi[j] - 4}L 1, ${doi[j] - 3}L 0, ${doi[j] + 5}L 0, ${doi[j] + 6}L 1` : "")).join("") + `, ${dur - 3}L`) : op0;
    return [ten + i, gon({ o: "12 12", up, d: D, op })];
  }));
};
/** Một cánh mũi dính ở đầu khúc dây: gap(t) là góc cụp thêm về thân, be = 1 hoặc -1. Góc bo hẹp nên hướng mũi lấy trung bình quanh t, trước sau `em` ms (`tre`: ngả vào cua muộn hơn mấy ms): cánh ngả vào cua sớm một chút và quay đều, không giật quá 21 độ mỗi khung. */
export const canhRay = (dur, dau, be, { gap, nut = [], up, em = 36, tre = 0 } = {}) => {
  const E = diem(dau(0)), g = (t) => diem(dau(t)), G = Array.from({ length: Math.round(dur / 2.5) + 1 }, (_, i) => g(i * 2.5)[2]), huong = (t) => { const n = Math.round(em / 2.5), c = (t - tre) / 2.5, a = Math.floor(c), q = (j) => { let x = 0; for (let i = -n; i <= n; i++) x += G[Math.max(0, Math.min(G.length - 1, j + i))]; return x / (2 * n + 1); }; return q(a) + (q(a + 1) - q(a)) * (c - a); };
  return gon({ o: `${so(E[0])} ${so(E[1])}`, up, tx: gonMoc((t) => g(t)[0] - E[0], dur, 0.02, nut), ty: gonMoc((t) => g(t)[1] - E[1], dur, 0.02, nut), r: gonMoc((t) => huong(t) - E[2] + (gap ? be * gap(t) : 0), dur, 0.3, nut, 0, 2), op: hienDong(dur) });
};
/** Nét của khúc dây: bốn mảnh chung một nhóm thuộc tính. */
export const veKhuc = (ten, c) => net("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + MANH.map(({ d }, i) => `<path data-part="${ten}${i}" d="${d}" ${AN}/>`).join("") + "</g>";
/** Mốc viết bằng số khung hình 60 Hz đổi ra ms. */
export const k60 = (s) => s.replace(/([\d.]+)(?=[OGFPSL] )/g, (n) => +((n * 50) / 3).toFixed(3));
// ===== repeat-2 =====
const DAU = 8.656, DAI = DAU + H + 2 * Q;
/** s: quãng dây xích chạy; keo: dây xích bị kéo giãn, mũi chạy trước đuôi chừng ấy; root: kênh cả khung; lac: mũi gật (độ). */
export const xich = (dur, { s, keo, lac, root }) => {
  const S = doc("tx", s, dur), K = keo ? doc("tx", keo, dur) : () => 0, L = lac ? doc("tx", lac, dur) : () => 0, nut = nutCua(s, keo, lac), op = {};
  for (const [n, x] of [["a", 0], ["b", VONG / 2]]) {
    const dau = (t) => DAU + x + S(t) + K(t), duoi = (t) => DAU - DAI + x + S(t) - K(t);
    Object.assign(op, khucRay(dur, n, duoi, dau, nut));
    op["m" + n] = canhRay(dur, dau, 1, { nut, gap: lac && L });
  }
  return { ...(root ? { root } : {}), yen: yenNghi(dur), ...op };
};
const MA = "M11 8.9893 14.3227 5.6667 11 2.344", MB = "M13 15 9.6773 18.3227 13 21.6467";
const A = "M5.6667 18.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667V8.3333c0-1.4733 1.1933-2.6667 2.6667-2.6667h8.656", B = "M18.3333 5.6667c1.4733 0 2.6667 1.1933 2.6667 2.6667v7.3333c0 1.4733-1.1933 2.6667-2.6667 2.6667H9.6773";
const TB = "M18.3333 4.6667c-.552 0-1 .448-1 1s.448 1 1 1c.9187 0 1.6667.748 1.6667 1.6667v7.3333c0 .9187-.748 1.6667-1.6667 1.6667h-6.252l1.6267-1.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.3227 3.3227c-.3907.3907-.3907 1.024 0 1.4147l3.3227 3.324c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6053-1.6067h6.232c2.0213 0 3.6667-1.644 3.6667-3.6667V8.3333c0-2.0227-1.6453-3.6667-3.6667-3.6667Z";
const TA = "M5.6667 17.3333c-.9187 0-1.6667-.748-1.6667-1.6667V8.3333c0-.9187.748-1.6667 1.6667-1.6667h6.2427l-1.616 1.616c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3227-3.3227c.3907-.3907.3907-1.024 0-1.4147l-3.3227-3.3227c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.616 1.616H5.6667c-2.0213 0-3.6667 1.644-3.6667 3.6667v7.3333c0 2.0227 1.6453 3.6667 3.6667 3.6667.552 0 1-.448 1-1s-.448-1-1-1Z";
const khucA = (c) => veKhuc("a", c) + net("ma", MA, c, AN), khucB = (c) => veKhuc("b", c) + net("mb", MB, c, AN);
export const veXich = {
  outline: net("yen", MB + B, 2) + khucB(2) + net("yen", MA + A) + khucA(1),
  "outline-duo": mang("nen", "M3 8C3 6.5272 4.1939 5.3333 5.6667 5.3333H18.3333C19.8061 5.3333 21 6.5272 21 8V16C21 17.4728 19.8061 18.6667 18.3333 18.6667H5.6667C4.1939 18.6667 3 17.4728 3 16V8Z", 2, 'opacity=".3"') + net("yen", MB + B) + khucB(1) + net("yen", MA + A) + khucA(1),
  fill: mang("yen", TB, 2) + khucB(2) + mang("yen", TA) + khucA(1),
  "fill-duo": mo(0.4, mang("yen", TB, 2), khucB(2)) + mang("yen", TA) + khucA(1),
};
const DUR = 1150;
export default {
  y: "Xích xe đạp: hai khúc xích lùi lại chùng xuống rồi chạy quanh khung, tới mỗi góc thì khựng một mắt, dội nhẹ, ăn răng rồi giật đi tiếp, khung lắc theo từng cú giật, đủ một vòng thì trượt quá chút rồi khớp chỗ",
  spec: spec(DUR, xich(DUR, {
    s: k60(`7S -2, 13S 12.7, 15S 11.7, 17L 11.7, 24S 25.6, 26S 24.6, 28L 24.6, 35S 41, 37S 40, 39L 40, 48S ${so(VONG + 1)}, 50L ${so(VONG + 1)}, 60S ${so(VONG)}`),
    root: { o: "12 12", sx: k60("7S .81, 49L .81, 61S 1"), sy: k60("7S .9, 49L .9, 61S 1"), r: k60("7S -2, 12S 0, 14O 2.2, 18S 0, 23L 0, 25O 3.5, 28S 0, 34L 0, 36O 2.2, 40S 0, 47L 0, 49O 3, 60S 0") },
  }), { tron: true }),
  ve: veXich,
};
