import { spec, AN } from "./_dung.mjs";
import { veBang } from "./rect-arrow-down.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
import { yenNghi } from "./arrow-trend-down.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Tấm bảng của họ rect-arrow-* vẽ liền một nét: mỗi cỡ, mỗi độ cong là một khung kín vẽ sẵn (nấc), mỗi khung hình hiện đúng một nấc. Nét luôn dày 2, không có chỗ nối nên không lộ mép sậm ở 24 px. =====
//   const B = bangNac(DUR, HINH.bang, { trai, phai, tren, day }, { khung, sai }) hoặc nocCong(DUR, HINH.bang, "mốc độ cong", { khung, sai });
//   spec(DUR, { ...B.bp, ...tenManh(DUR, HINH.ten, mốc) }, { tron: true }), ve: B.ve(HINH, TO)
// khung: { o, tx, ty, r, k } của riêng tấm bảng, chạy liên tục. sai: nấc lệch số thật nhiều nhất bao nhiêu đơn vị.
const so = (n) => +n.toFixed(2), R = 2.6667, K = (4 / 3) * Math.tan(Math.PI / 8) * R;
const lech = (a, b) => Math.max(...a.map((x, i) => Math.abs(x - b[i])));
const nacHinh = (dur, moc, hinh, { khung, sai = 0.14 } = {}) => {
  const F = moc.map((m) => (m ? doc("tx", m, dur) : () => 0)), n = Math.round(dur / (1000 / 60)), V = Array.from({ length: n + 1 }, (_, i) => F.map((f) => (i > n - 2 ? 0 : f((dur * i) / n)))), N = [moc.map(() => 0)], doan = [];
  // Lúc đứng giữ thì đúng nấc; còn lại gom các số gần nhau thành một nấc.
  V.forEach((v, i) => { if (i && lech(v, V[i - 1]) < 1e-3 && !N.some((g) => lech(g, v) < 0.02)) N.push(v); });
  // Chạy nhanh thì mắt không thấy lệch, cho lệch thêm theo tốc độ; gom lúc chậm trước.
  V.map((v, i) => [v, lech(V[Math.max(0, i - 1)], V[Math.min(n, i + 1)]) / 2]).sort((a, b) => a[1] - b[1]).forEach(([v, toc]) => { if (!N.some((g) => lech(g, v) <= Math.min(0.5, sai + 0.35 * toc))) N.push(v); });
  V.forEach((v, i) => { const m = N.indexOf(N.reduce((a, b) => (lech(b, v) < lech(a, v) ? b : a))); if (doan.at(-1)?.m !== m) doan.push({ m, t: i && mocDoi(i + 0.155, dur) }); });
  // Nấc mới hiện đủ rồi nấc cũ mới tắt (track() tự lùi mốc tắt 1 ms nên ở đây viết sớm 1 ms).
  const ms = (t) => +t.toFixed(1), op = (m) => "0L 0, " + doan.map((d, i) => (d.m !== m ? "" : `${i ? `${d.t}L 0, ${ms(d.t + 0.6)}L 1` : "1L 1"}, ${doan[i + 1] ? `${ms(doan[i + 1].t - 0.4)}L 1, ${ms(doan[i + 1].t + 0.2)}L 0` : `${dur - 3}L 1, ${dur - 2}L 0`}`)).filter(Boolean).join(", ");
  const dung = [...new Set(doan.map((d) => d.m))], up = khung ? { up: "khung" } : {};
  return {
    bp: { yen: yenNghi(dur), ...(khung ? { khung } : {}), ...Object.fromEntries(dung.map((m) => ["m" + m, { o: "12 12", ...up, op: op(m) }])) },
    // Bốn style, mượn mũi tên và hình nghỉ của veBang, thay các mảnh bảng bằng các nấc.
    ve: (H, to) => {
      const nhom = (them) => `<g data-lop="" ${them}>${dung.map((m) => `<path data-part="m${m}" ${AN} d="${hinh(N[m])}"/>`).join("")}</g>`, N2 = 'stroke-linejoin="round" stroke-width="2"', F2 = "fill:var(--hi-c2,currentColor)";
      const net = nhom(`fill="none" stroke="currentColor" ${N2}`), thay = { outline: [net], "outline-duo": [nhom(`data-color="color-2" style="${F2}"`), net], fill: [nhom(`fill="currentColor" stroke="currentColor" ${N2}`)], "fill-duo": [nhom(`data-color="color-2" style="${F2};stroke:var(--hi-c2,currentColor)" ${N2}`)] };
      return Object.fromEntries(Object.entries(veBang(H, to)).map(([s, h]) => { let i = 0; return [s, h.replace(/(?:<path [^>]*data-part="(?:tt|tp|dp|dt|en|ed|el|er|lx|ly)"[^>]*>)+/g, () => thay[s][i++])]; }));
    },
  };
};
/** Viết số cho ngắn. */
const n = (...V) => V.map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** Bảng chữ nhật, bốn cạnh dời được: trai, phai, tren, day (theo trục khung, dương là phải, xuống). Không có mốc nào thì là một nét liền chạy theo khung. */
export const bangNac = (dur, [x0, y0, x1, y1], moc = {}, them) => {
  const ten = ["trai", "phai", "tren", "day"], k = R - K;
  for (const t in moc) if (!ten.includes(t)) throw Error(`không có mốc "${t}"`);
  return nacHinh(dur, ten.map((t) => moc[t]), ([a, b, c, d]) => { const w = x1 + b - x0 - a - 2 * R, h = y1 + d - y0 - c - 2 * R; return `M${n(x0 + a, y0 + c + R)}v${n(h)}c${n(0, K, k, R, R, R)}h${n(w)}c${n(K, 0, R, -k, R, -R)}v${n(-h)}c${n(0, -K, -k, -R, -R, -R)}h${n(-w)}c${n(-K, 0, -R, k, -R, R)}Z`; }, them);
};
/** Bảng có nóc cong; mốc là độ cong: dương thì nóc vồng lên bấy nhiêu đơn vị, hai vai tụt, hai hông chụm; âm thì võng xuống. */
export const nocCong = (dur, B, moc, them) => nacHinh(dur, [moc], ([v]) => khungCong(B, v), them);
/** Khung với nóc cong v: vai tụt và hông chụm khi vồng, vai nhô khi võng; góc bo mở bớt ra để nối êm vào nóc. */
const khungCong = ([x0, y0, x1, y1], v) => {
  const u = Math.abs(v), hong = (v > 0 ? 1.7 : 0.8) * (1 - Math.exp(-u / 2.4)), vai = v > 0 ? 0.3 * v : 0.06 * v, xl = x0 + hong, xr = x1 - hong, ys = y0 + R + vai, c = (xl + xr) / 2;
  // Góc quay thiếu (thừa) g để dốc đầu nóc bằng dốc của cung parabol.
  let g = 0; const T = () => [xl + R - R * Math.sin(g), ys - R * Math.cos(g)];
  for (let i = 0; i < 60; i++) { const [tx, ty] = T(); g += 0.3 * (Math.atan((1.75 * (ty - (y0 - v))) / (c - tx)) - g); }
  const [tx, ty] = T(), yd = y0 - v, l = 0.42 * (c - tx), cg = [l * 0.8 * Math.cos(g), l * 0.8 * Math.sin(g)];
  const k = R - K, e = xr - xl - 2 * R, w = c - tx, h = ty - yd;
  const cung = (x, y) => `a${n(R, R, 0, 0, 0, x, y)}`;
  return `M${n(xl, ys)}v${n(y1 - R - ys)}c${n(0, K, k, R, R, R)}h${n(e)}c${n(K, 0, R, -k, R, -R)}V${n(ys)}${cung(xl - tx, ty - ys)}c${n(-cg[0], -cg[1], l - w, -h, -w, -h)}s${n(cg[0] - w, h - cg[1], -w, h)}${cung(xl - tx, ys - ty)}Z`;
};
// ===== rect-arrow-up =====
export const HINH = { bang: [2.3333, 4.3333, 21.6667, 19.6667], ten: { mui: [12, 8.3333], huong: [0, -1], dai: 7.6667, toi: 12, canh: 4.714 } };
export const TO = {
  fill: "m19 3.3333H5c-2.0221 0-3.6667 1.6445-3.6667 3.6667v10c0 2.0221 1.6445 3.6667 3.6667 3.6667h14c2.0221 0 3.6667-1.6445 3.6667-3.6667v-10c0-2.0221-1.6445-3.6667-3.6667-3.6667Zm-2.9596 9.0404c-.1953.1953-.4505.2929-.7071.2929s-.5117-.0976-.7071-.2929l-1.6263-1.6263v5.2527c0 .5521-.4479 1-1 1s-1-.4479-1-1v-5.2527l-1.6263 1.6263c-.3907.3907-1.0235.3907-1.414 0s-.3907-1.0235 0-1.414l3.3333-3.3333c.3907-.3907 1.0235-.3907 1.414 0l3.3333 3.3333c.3907.3907.3907 1.0235 0 1.414Z",
  duo: "m12.7071 7.6263c-.3907-.3907-1.0235-.3907-1.414 0l-3.3333 3.3333c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l1.6263-1.6263v5.2527c0 .5521.4479 1 1 1s1-.4479 1-1v-5.2527l1.6263 1.6263c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414l-3.3333-3.3333Z",
};
const DUR = 950;
// Khe mũi tới nóc = 2 + độ cong - mui.
const NOC = "150S -.8, 183.333L -.8, 250S -.5, 400O 3.2, 483.333L 3.2, 600S -1.2, 633.333L -1.2, 766.667S .5, 866.667S 0";
const B = nocCong(DUR, HINH.bang, NOC);
export default {
  y: "Mũi tên nhún xuống rồi đội thẳng lên nóc, nóc vồng lên như mái lều, hai hông bị rút chụm vào, rồi mái căng phẳng trở lại ấn mũi tên tụt xuống và cả hai về chỗ",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "150S -1.7, 183.333L -1.7, 250F .6, 264L .6, 414O 4.4, 466.667L 4.4, 583.333S -.3, 666.667O -1, 800S .2, 883.333S 0", duoi: "150S -.7, 183.333L -.7, 266.667F .6, 416.667O 3.4, 483.333L 3.4, 616.667S -.7, 666.667O -.9, 800S .2, 883.333S 0",
      cup: "150S 5, 200L 5, 300S -4, 383.333S 5, 483.333L 5, 616.667S 7, 666.667L 7, 800S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
