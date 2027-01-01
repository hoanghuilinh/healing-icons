import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, yenNghi, nutCua } from "./arrow-trend-down.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
// ===== Dùng chung cho họ rect-arrow-*: tấm bảng mềm và mũi tên chơi trên bảng. Bốn góc bo chỉ dời, bốn cạnh dài ngắn dọc theo chính nó, nên bảng kéo, dồn thế nào nét vẫn dày 2 và góc không méo. =====
//   spec: spec(DUR, { ...bang(DUR, HINH.bang, mốc), ...tenManh(DUR, HINH.ten, mốc) }, { tron: true }), ve: veBang(HINH, { fill, duo })
// HINH.bang: [x trái, y nóc, x phải, y đáy] theo tim nét; góc bo 2,6667. HINH.ten: như tenManh (mui, huong, dai, toi, canh).
const so = (n) => +n.toFixed(4), R = 2.6667, CH = 1, L = R + CH, GOI = 0.1;
/** Mốc (mặc định 0): trai, phai, tren, day: cạnh dời bao nhiêu (theo trục khung, dương là phải, xuống). khung: { o, r, k, tx, ty, s } của riêng tấm bảng (mũi không theo; muốn cả hai cùng nghiêng thì dùng root). */
export const bang = (dur, [x0, y0, x1, y1], moc = {}, khung) => {
  const ten = ["trai", "phai", "tren", "day"];
  for (const k in moc) if (!ten.includes(k)) throw Error(`không có mốc "${k}"`);
  const op = hienDong(dur), up = khung ? "khung" : undefined, K = Object.fromEntries(ten.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), W = x1 - x0, H = y1 - y0;
  for (let t = 0; t <= dur; t += 5) { const w = W + K.phai(t) - K.trai(t), h = H + K.day(t) - K.tren(t); if (Math.min(w, h) < 2 * L + 0.5) throw Error(`bảng hẹp ${w.toFixed(1)} x ${h.toFixed(1)} lúc ${t} ms`); }
  const nx = nutCua(moc.trai, moc.phai), ny = nutCua(moc.tren, moc.day), co = (a, b, l, nut) => gonMoc((t) => 1 + (K[b](t) - K[a](t)) / l, dur, 0.0015, nut, 1, 4);
  const bp = (o, tx, ty, them) => gon({ o, up, tx, ty, ...them, op });
  // Cạnh co giãn quanh đầu gắn với góc trái (nóc), đầu kia tự tới đúng góc phải (đáy).
  const ngang = co("trai", "phai", W - 2 * L, nx), dung = co("tren", "day", H - 2 * L, ny), ox = `${so(x0 + L)} 12`, oy = `12 ${so(y0 + L)}`;
  return {
    yen: yenNghi(dur), ...(khung ? { khung } : {}),
    tt: bp("12 12", moc.trai, moc.tren), tp: bp("12 12", moc.phai, moc.tren), dp: bp("12 12", moc.phai, moc.day), dt: bp("12 12", moc.trai, moc.day),
    en: bp(ox, moc.trai, moc.tren, { sx: ngang }), ed: bp(ox, moc.trai, moc.day, { sx: ngang }), el: bp(oy, moc.trai, moc.tren, { sy: dung }), er: bp(oy, moc.phai, moc.tren, { sy: dung }),
    lx: bp(`${so(x0 + R)} ${so(y0)}`, moc.trai, moc.tren, { sx: co("trai", "phai", W - 2 * R, nx), sy: co("tren", "day", H, ny) }), ly: bp(`${so(x0)} ${so(y0 + R)}`, moc.trai, moc.tren, { sx: co("trai", "phai", W, nx), sy: co("tren", "day", H - 2 * R, ny) }),
  };
};
// Điểm phụ diện tích 0 nới khung bao, để Chromium không vẽ mép thẳng xoay nhẹ thành bậc thang.
const NOI = (x, y) => `M${so(x - 3)} ${so(y - 3)}h0ZM${so(x + 3)} ${so(y + 3)}h0Z`;
/** Các mảnh viền, cùng một màu. */
const vien = ([x0, y0, x1, y1]) => {
  const goc = (k, x, y, i, j) => net(k, `M${x} ${so(y + j * L)}v${so(-j * CH)}a${R} ${R} 0 0 ${i * j > 0 ? 1 : 0} ${so(i * R)} ${so(-j * R)}h${so(i * CH)}${NOI(x + i, y + j)}`, 1, AN).replace('linecap="round"', 'linecap="butt"');
  // Cạnh: chồng lên góc rất ít (GOI) ở mép (chồng nhiều thì mép mờ bị tô hai lần, ở 24 px lộ cục), chỉ có lưỡi hẹp lùi vào 0,5 chui vào góc che khe.
  const thanh = (k, x, y, l, doc) => mang(k, (doc ? `M${so(x - 1)} ${so(y - GOI)}h2v${so(l + 2 * GOI)}h-2ZM${so(x - 0.5)} ${so(y - 0.8)}h1v${so(l + 1.6)}h-1Z` : `M${so(x - GOI)} ${so(y - 1)}h${so(l + 2 * GOI)}v2h${so(-l - 2 * GOI)}ZM${so(x - 0.8)} ${so(y - 0.5)}h${so(l + 1.6)}v1h${so(-l - 1.6)}Z`) + NOI(x, y), 1, AN);
  return goc("tt", x0, y0, 1, 1) + goc("tp", x1, y0, -1, 1) + goc("dp", x1, y1, -1, -1) + goc("dt", x0, y1, 1, -1) + thanh("en", x0 + L, y0, x1 - x0 - 2 * L) + thanh("ed", x0 + L, y1, x1 - x0 - 2 * L) + thanh("el", x0, y0 + L, y1 - y0 - 2 * L, 1) + thanh("er", x1, y0 + L, y1 - y0 - 2 * L, 1);
};
/** Mảng đặc, ra ngoài tim nét v đơn vị: bốn góc và hai tấm bắt chéo. Tấm lx (ngang) cao trọn, ly (dọc) rộng trọn: co giãn theo tim nét, phần v thừa lệch không đáng kể nhờ miếng góc phủ. */
const khoi = ([x0, y0, x1, y1], v, c) => {
  const r = so(R + v), hop = (k, a, b, e, f) => mang(k, `M${so(a)} ${so(b)}H${so(e)}V${so(f)}H${so(a)}Z` + NOI(a, b), c, AN), thanh = (k, x, y, l, doc) => mang(k, (doc ? `M${so(x - v)} ${so(y - GOI)}h${so(v + 1.5)}v${so(l + 2 * GOI)}h${so(-v - 1.5)}ZM${so(x - v + 0.3)} ${so(y - 0.8)}h${so(v + 1)}v${so(l + 1.6)}h${so(-v - 1)}Z` : `M${so(x - GOI)} ${so(y - v)}v${so(v + 1.5)}h${so(l + 2 * GOI)}v${so(-v - 1.5)}ZM${so(x - 0.8)} ${so(y - v + 0.3)}v${so(v + 1)}h${so(l + 1.6)}v${so(-v - 1)}Z`), c, AN);
  const nguoc = (k, x, y, l, doc) => mang(k, doc ? `M${so(x + v)} ${so(y - GOI)}h${so(-v - 1.5)}v${so(l + 2 * GOI)}h${so(v + 1.5)}ZM${so(x + v - 0.3)} ${so(y - 0.8)}h${so(-v - 1)}v${so(l + 1.6)}h${so(v + 1)}Z` : `M${so(x - GOI)} ${so(y + v)}v${so(-v - 1.5)}h${so(l + 2 * GOI)}v${so(v + 1.5)}ZM${so(x - 0.8)} ${so(y + v - 0.3)}v${so(-v - 1)}h${so(l + 1.6)}v${so(v + 1)}Z`, c, AN), W = x1 - x0 - 2 * L, H = y1 - y0 - 2 * L;
  // Góc: một miếng liền cung và hai đoạn thẳng dài CH, chạm khít dải cạnh, cộng hai lưỡi lùi vào 0,8 chui dưới cạnh và lòng. Cạnh: dải bề rộng v + 1,5 đi theo mép, có lưỡi lùi vào che khe. Lòng: hai tấm bắt chéo.
  const goc = (k, x, y, i, j) => mang(k, `M${so(x + i * CH)} ${so(y - j * r)}H${so(x)}A${r} ${r} 0 0 ${i * j > 0 ? 0 : 1} ${so(x - i * r)} ${so(y)}V${so(y + j * CH)}H${so(x + i * CH)}ZM${so(x + i * 2.2)} ${so(y - j * (r - 0.8))}H${so(x)}V${so(y + j * 2.2)}H${so(x + i * 2.2)}ZM${so(x + i * 2.2)} ${so(y)}H${so(x - i * (r - 0.8))}V${so(y + j * 2.2)}H${so(x + i * 2.2)}Z`, c, AN);
  const G = [["tt", x0 + R, y0 + R, 1, 1], ["tp", x1 - R, y0 + R, -1, 1], ["dp", x1 - R, y1 - R, -1, -1], ["dt", x0 + R, y1 - R, 1, -1]];
  return G.map(([k, x, y, i, j]) => goc(k, x, y, i, j)).join("") + (v ? thanh("en", x0 + L, y0, W) + nguoc("ed", x0 + L, y1, W) + thanh("el", x0, y0 + L, H, 1) + nguoc("er", x1, y0 + L, H, 1) : "") + hop("lx", x0 + R, y0, x1 - R, y1) + hop("ly", x0, y0 + R, x1, y1 - R);
};
/** Bốn style. fill: cả hình bản Fill; duo: mũi tên bản Fill Duo; lechDuo: mũi bản Fill Duo vẽ lệch so với ba bản kia [x, y]. */
export const veBang = ({ bang: B, ten: T }, { fill, duo, lechDuo = [0, 0] }) => {
  const [x0, y0, x1, y1] = B, [dx, dy] = T.huong, w = T.canh * CHEO, P = (e) => (f, v) => `${so(T.mui[0] + e[0] + f * dx - v * dy)} ${so(T.mui[1] + e[1] + f * dy + v * dx)}`;
  const nep = (v) => { const r = so(R + v), a = `a${r} ${r} 0 0 1 `; return `M${so(x0 + R)} ${so(y0 - v)}H${so(x1 - R)}${a}${r} ${r}V${so(y1 - R)}${a}${-r} ${r}H${so(x0 + R)}${a}${-r} ${-r}V${so(y0 + R)}${a}${r} ${-r}Z`; };
  const dong = (f, e = [0, 0]) => { const p = P(e), m = p(0, 0); return f("tl", `M${m}L${p(-T.toi, 0)}`) + f("ct", `M${m}L${p(-w, -w)}`) + f("cp", `M${m}L${p(-w, w)}`); }, p = P([0, 0]);
  const ten = (c) => net("yen", `M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}`, c) + net("yen", `M${p(0, 0)}L${p(-T.dai, 0)}`, c) + dong((k, d) => net(k, d, c, AN)), khung = net("yen", nep(0)) + vien(B);
  // Trong mặt nạ có cả mũi nghỉ, để lúc đổi hình nghỉ và hình động lỗ không bị bịt một khung.
  const denYen = netDen("yen", `M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}M${p(0, 0)}L${p(-T.dai, 0)}`);
  return {
    outline: khung + ten(2), "outline-duo": mo(0.3, mang("yen", nep(0), 2), khoi(B, 0, 2)) + khung + ten(1),
    fill: mang("yen", fill) + khoet(denYen + dong((k, d) => netDen(k, d, 2, AN)), khoi(B, 1, 1)),
    "fill-duo": mo(0.4, mang("yen", nep(1), 2), khoi(B, 1, 2)) + mang("yen", duo) + dong((k, d) => net(k, d, 1, AN), lechDuo),
  };
};
// ===== rect-arrow-down =====
export const HINH = { bang: [2.3333, 4.3333, 21.6667, 19.6667], ten: { mui: [12, 15.6667], huong: [0, 1], dai: 7.6667, toi: 10.5, canh: 4.714 } };
const DUR = 950;
export default {
  y: "Tấm bảng là bàn đạp: mũi tên nhảy lên, bảng nhổm cao đón, rồi mũi giậm xuống, bảng lùn hẳn đi và bè ngang ra hai bên, giữ một nhịp, rồi bảng đứng cao dậy hất mũi lên và cả hai về chỗ",
  spec: spec(DUR, {
    ...bang(DUR, HINH.bang, {
      tren: "150S -2.4, 200L -2.4, 333.333F 5, 400L 5.4, 533.333O -1.8, 583.333L -1.8, 733.333S .5, 866.667S 0", day: "150S .1, 283.333L .1, 333.333O 1.9, 400L 1.9, 533.333O -.5, 583.333L -.5, 733.333S .3, 866.667S 0",
      trai: "150S .9, 283.333L .9, 333.333O -.75, 400L -.8, 533.333O .7, 583.333L .7, 733.333S -.2, 866.667S 0", phai: "150S -.9, 283.333L -.9, 333.333O .75, 400L .8, 533.333O -.7, 583.333L -.7, 733.333S .2, 866.667S 0",
    }),
    ...tenManh(DUR, HINH.ten, {
      mui: "150S -2.9, 200L -2.9, 283.333F 1.3, 333.333O 3.1, 400L 3.1, 533.333O -2.4, 583.333L -2.4, 733.333S .4, 866.667S 0", duoi: "150S -2, 200L -2, 283.333F 2, 333.333O 5, 400L 5.4, 533.333O -1.4, 583.333L -1.4, 733.333S .5, 866.667S 0",
      cup: "150S 6, 250L 6, 316.667S -8, 400L -8, 533.333S 5, 733.333S 0",
    }),
  }, { tron: true }),
  ve: veBang(HINH, {
    fill: "m19 3.3333H5c-2.0221 0-3.6667 1.6445-3.6667 3.6667v10c0 2.0221 1.6445 3.6667 3.6667 3.6667h14c2.0221 0 3.6667-1.6445 3.6667-3.6667v-10c0-2.0221-1.6445-3.6667-3.6667-3.6667Zm-2.9596 9.7071-3.3333 3.3333c-.1953.1953-.4505.2929-.7071.2929s-.5117-.0976-.7071-.2929l-3.3333-3.3333c-.3907-.3907-.3907-1.0235 0-1.414s1.0235-.3907 1.414 0l1.6263 1.6263v-5.2527c0-.5521.4479-1 1-1s1 .4479 1 1v5.2527l1.6263-1.6263c.3907-.3907 1.0235-.3907 1.414 0s.3907 1.0235 0 1.414Z",
    duo: "m16.0404 11.6263c-.3907-.3907-1.0235-.3907-1.414 0l-1.6263 1.6263v-5.2527c0-.5521-.4479-1-1-1s-1 .4479-1 1v5.2527l-1.6263-1.6263c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l3.3333 3.3333c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3.3333-3.3333c.3907-.3907.3907-1.0235 0-1.414Z",
  }),
};
