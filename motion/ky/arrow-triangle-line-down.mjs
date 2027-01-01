import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { gonMoc, gon, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== Dùng chung cho arrow-triangle-line-*: đầu tam giác bo góc cộng thân thẳng, chỉ hướng nào cũng được =====
// Thân là một nét liền gắn vào giữa đáy tam giác, dài ngắn bằng kênh d. Tam giác bẹp thì vẽ lại từ ba thanh (chỉ dài ngắn dọc thanh) và ba miếng góc cứng, nên nét luôn dày 2 và góc bo giữ nguyên.
// H: { goc: [x, y] giữa đáy tam giác lúc nghỉ, huong: [x, y] hướng chỉ, dài 1, dai: thân lúc nghỉ, toi: thân dài nhất khi động, cao, rong: chiều cao và nửa đáy của tam giác nhọn (tính ở giữa nét, chưa bo góc), bo: bán kính bo }
//   DUNG: số của tam giác đứng (down, up, left, right); CHEO_TG: tam giác vuông ở góc (expand, minimize).
// Nhiều mũi tên trong một icon: mỗi mũi một tiền tố p khác nhau ("a", "b"...).
export const DUNG = { cao: 7.877, rong: 5.333, bo: 2 / 3 }, CHEO_TG = { cao: 4.478, rong: 4.478, bo: 1 / 3 };
const DO = 180 / Math.PI, so = (n) => +n.toFixed(4), L0 = 6, VE_KHOP = 25;
const TEN = ["mui", "duoi", "ngang", "x", "y", "nghieng", "lac", "bep", "phinh"];
const nhan = (m, k) => (m && Math.abs(k) > 1e-6 ? m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(3)) : undefined);
/** Ba đỉnh của tam giác đã lùi vào một khoảng bo (tâm của ba góc tròn), theo [dọc hướng chỉ, ngang]: góc đáy âm, góc đáy dương, đỉnh. */
const loi = (L, w, b) => { const a = Math.atan2(w, L), v = w - b / Math.tan((Math.PI / 2 - a) / 2); return [[b, -v], [b, v], [L - b / Math.sin(a), 0]]; };
const BO_PHAN = ["b0", "b1", "b2", "c0", "c1", "c2"];
/**
 * Bộ phận của một mũi tên. Mốc (đơn vị, mặc định 0): mui, duoi: đầu tam giác, đuôi đi tới theo hướng chỉ (thân tự dài ngắn); ngang: dạt ngang; x, y: dời cả mũi tên theo khung;
 * nghieng: xoay cả mũi tên (độ) quanh điểm cách đáy tam giác `tam` đơn vị về phía đuôi (âm là về phía đỉnh); lac: riêng tam giác gật quanh giữa đáy; bep: tam giác thấp đi bấy nhiêu (âm là nhọn dài ra); phinh: nửa đáy rộng thêm bấy nhiêu.
 * yen: false khi icon tự lo bộ phận "yen". Có bep hoặc phinh thì lúc vẽ phải bật { bep: true }.
 */
export const tamGiac = (dur, H, moc, { p = "", tam = 0, yen = true } = {}) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const K = Object.fromEntries(TEN.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), [dx, dy] = H.huong, G = H.goc, g = G.map(so).join(" "), op = hienDong(dur);
  const up = moc.x || moc.y || moc.nghieng ? { up: p + "ten" } : {}, theo = gon({ tx: nhan(moc.mui, dx), ty: nhan(moc.mui, dy), tx2: nhan(moc.ngang, -dy), ty2: nhan(moc.ngang, dx) });
  const o = yen ? { yen: yenNghi(dur) } : {};
  if (up.up) o[p + "ten"] = gon({ o: `${so(G[0] - tam * dx)} ${so(G[1] - tam * dy)}`, tx: moc.x, ty: moc.y, r: moc.nghieng });
  if (H.dai) o[p + "t"] = gon({ o: g, ...up, ...theo, op, d: gonMoc((t) => { const l = H.dai + K.mui(t) - K.duoi(t); if (l > H.toi + 0.01 || l < 0.3) throw Error(`thân dài ${l.toFixed(2)} lúc ${t.toFixed()} ms, chỉ được từ 0.3 tới ${H.toi}`); return (1 - l / H.toi) / 1.01; }, dur, 0.002, nutCua(moc.mui, moc.duoi), 0, 4) });
  if (!moc.bep && !moc.phinh) { o[p + "g"] = gon({ o: g, ...up, ...theo, r: moc.lac, op }); o[p + "n"] = gon({ o: g, ...up, ...theo, r: moc.lac }); return o; }
  const nut = nutCua(...Object.values(moc)), goc0 = Math.atan2(dy, dx) * DO, V = (t) => loi(H.cao - K.bep(t), H.rong + K.phinh(t), H.bo), N = loi(H.cao, H.rong, H.bo);
  const ra = ([f, v], t) => { const c = Math.cos(K.lac(t) / DO), s = Math.sin(K.lac(t) / DO), x = f * dx - v * dy, y = f * dy + v * dx; return [G[0] + K.mui(t) * dx - K.ngang(t) * dy + x * c - y * s, G[1] + K.mui(t) * dy + K.ngang(t) * dx + x * s + y * c]; };
  const ghep = (f, nghi) => { const nho = new Map(), F = (t) => { if (!nho.has(t)) nho.set(t, f(t)); return nho.get(t); }; return gon(Object.fromEntries(Object.entries({ tx: 0.012, ty: 0.012, r: 0.15, k: 0.15, sx: 0.0025, sy: 0.0025 }).filter(([k]) => k in nghi).map(([k, sai]) => [k, gonMoc((t) => F(t)[k], dur, sai, nut, nghi[k], k === "r" || k === "k" ? 2 : 4)]))); };
  const quay = (a, b) => ((a - b + 540) % 360) - 180;
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3;
    // Thanh và miếng góc vẽ quanh 12 12, nằm ngang, phía ngoài ở dưới.
    o[p + "b" + i] = { o: "12 12", ...up, op, ...ghep((t) => { const a = ra(V(t)[i], t), b = ra(V(t)[j], t); return { tx: (a[0] + b[0]) / 2 - 12, ty: (a[1] + b[1]) / 2 - 12, r: quay(Math.atan2(b[1] - a[1], b[0] - a[0]) * DO, 0), sx: Math.hypot(b[0] - a[0], b[1] - a[1]) / L0 }; }, { tx: 0, ty: 0, r: 0, sx: 1 }) };
    const q = (i + 2) % 3;
    o[p + "c" + i] = { o: "12 12", ...up, op, ...ghep((t) => { const a = ra(V(t)[i], t), b = ra(V(t)[j], t), c = ra(V(t)[q], t), e = (m) => { const l = Math.hypot(m[0] - a[0], m[1] - a[1]); return [(a[0] - m[0]) / l, (a[1] - m[1]) / l]; }, [u, w] = [e(b), e(c)]; return { tx: a[0] - 12, ty: a[1] - 12, r: quay(Math.atan2(u[1] + w[1], u[0] + w[0]) * DO, 0) }; }, { tx: 0, ty: 0, r: 0 }) };
  }
  // Lòng tam giác: phép biến hình đưa ba đỉnh lúc nghỉ về ba đỉnh lúc này.
  o[p + "n"] = { o: g, ...up, ...ghep((t) => {
    const v = V(t), kf = (v[2][0] - v[0][0]) / (N[2][0] - N[0][0]), kv = v[1][1] / N[1][1], c = ra([H.bo * (1 - kf), 0], t), T = goc0 / DO, c1 = Math.cos(T), s1 = Math.sin(T), c2 = Math.cos(T + K.lac(t) / DO), s2 = Math.sin(T + K.lac(t) / DO);
    return { tx: c[0] - G[0], ty: c[1] - G[1], ...tach(c2 * kf * c1 + s2 * kv * s1, s2 * kf * c1 - c2 * kv * s1, c2 * kf * s1 - s2 * kv * c1, s2 * kf * s1 + c2 * kv * c1) };
  }, { tx: 0, ty: 0, r: 0, k: 0, sx: 1, sy: 1 }) };
  return o;
};
/**
 * Bốn style. Mỗi mũi tên một mục { H, p, mau: [màu thân, màu đầu] (màu 2 là lớp mờ của Fill Duo), dau: đường gốc của tam giác ở bản viền, bep: có dùng bep, phinh không,
 * mauDuo: màu nét của tam giác ở Outline Duo (mặc định 1; arrow-triangle-line-down là 2), fill, duo: [[màu, đường], ...] bản tô lúc nghỉ }.
 */
export const veTamGiac = (ds) => {
  const xong = ds.map(({ H, p = "", mau, mauDuo = 1, dau, bep, fill, duo }) => {
    const [dx, dy] = H.huong, q = (k) => `${so(H.goc[0] - k * dx)} ${so(H.goc[1] - k * dy)}`, goc0 = Math.atan2(dy, dx), [A, B, C] = loi(H.cao, H.rong, H.bo), R = H.bo + 1;
    const than = (c) => (H.dai ? net(p + "t", `M${q(0)}L${q(H.toi)}`, c, AN) : ""), thanYen = (c) => (H.dai ? net("yen", `M${q(0)}L${q(H.dai)}`, c) : "");
    const tron = (c) => (c === 2 ? 'data-color="color-2" style="fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)"' : 'fill="currentColor" stroke="currentColor"');
    const manh = (c, to) => BO_PHAN.map((k, i) => {
      if (i < 3) return mang(p + k, `M${12 - L0 / 2} ${so(12 + (to ? -R : H.bo - 1))}h${L0}V${so(12 + R)}h-${L0}z`, c, AN);
      const [a, b, d] = [[A, B, C], [B, C, A], [C, A, B]][i - 3], g = (m) => Math.atan2(m[1] - a[1], m[0] - a[0]), trong = Math.abs(((g(b) - g(d)) * DO + 540) % 360 - 180), h = ((180 - trong) / 2 + VE_KHOP) / DO, x = so(12 + R * Math.cos(h)), y = R * Math.sin(h);
      return mang(p + k, `M11.6 12L${x} ${so(12 - y)}A${so(R)} ${so(R)} 0 0 1 ${x} ${so(12 + y)}z`, c, AN);
    }).join("");
    const dauDong = (c, to) => (bep ? (to ? mang(p + "n", tamGiacLoi(H, goc0), c) : "") + manh(c, to) : to ? `<path data-part="${p}g" ${tron(c)} stroke-width="2" stroke-linejoin="round" d="${dau}" ${AN}/>` : net(p + "g", dau, c, AN));
    return { p, mau, mauDuo, than, thanYen, dauDong, dauYen: (c) => net("yen", dau, c), nhat: mang(p + "n", dau, 2, 'opacity=".3"'), fill, duo };
  });
  const tam = (k) => xong.map(k).join("");
  const mau2 = (k) => { const s = xong.flatMap(k).filter(Boolean); return s.length ? mo(0.4, ...s) : ""; };
  return {
    outline: tam((a) => a.thanYen(a.mau[0]) + a.than(a.mau[0]) + a.dauYen(a.mau[1]) + a.dauDong(a.mau[1])),
    "outline-duo": tam((a) => a.thanYen(1) + a.than(1) + a.nhat + a.dauYen(a.mauDuo) + a.dauDong(a.mauDuo)),
    fill: tam((a) => a.fill.map(([c, d]) => mang("yen", d, c)).join("") + a.than(a.mau[0]) + a.dauDong(a.mau[1], true)),
    "fill-duo": mau2((a) => [...a.duo.filter(([c]) => c === 2).map(([c, d]) => mang("yen", d, c)), a.mau[0] === 2 && a.than(2), a.mau[1] === 2 && a.dauDong(2, true)]) + tam((a) => a.duo.filter(([c]) => c === 1).map(([c, d]) => mang("yen", d, c)).join("") + (a.mau[0] === 1 ? a.than(1) : "") + (a.mau[1] === 1 ? a.dauDong(1, true) : "")),
  };
};
const tamGiacLoi = (H, g) => `M${loi(H.cao, H.rong, H.bo).map(([f, v]) => `${so(H.goc[0] + f * Math.cos(g) - v * Math.sin(g))} ${so(H.goc[1] + f * Math.sin(g) + v * Math.cos(g))}`).join("L")}z`;
// ===== arrow-triangle-line-down =====
export const HINH = { goc: [12, 13.6667], huong: [0, 1], dai: 10.6667, toi: 18, ...DUNG };
export const VE = {
  dau: "m12.552 20.7293 4.0773-6.0213c.3-.4427-.0173-1.04-.552-1.04H7.9227c-.5347 0-.852.5973-.552 1.04l4.0773 6.0213c.264.3907.84.3907 1.104 0Z",
  fill: [[2, "M12 14.6667c-.552 0-1-.448-1-1V3c0-.552.448-1 1-1s1 .448 1 1V13.6667c0 .552-.448 1-1 1Z"], [1, "M16.0773 12.6667H7.9227c-.6173 0-1.1827.3387-1.472.8853-.2893.5453-.2547 1.2027.092 1.716l4.0773 6.0227c.3107.4587.8267.732 1.38.732s1.0693-.2747 1.38-.732l4.0773-6.0227c.3467-.512.3813-1.1693.092-1.716-.2893-.5467-.8547-.8853-1.472-.8853Z"]],
  duo: [[2, "M12 14.6667C11.448 14.6667 11 14.2187 11 13.6667V3C11 2.448 11.448 2 12 2 12.552 2 13 2.448 13 3V13.6667C13 14.2187 12.552 14.6667 12 14.6667Z"], [1, "M16.0773 12.6667H7.9227C7.3053 12.6667 6.74 13.0053 6.4507 13.552 6.1613 14.0973 6.196 14.7547 6.5427 15.268L10.62 21.2907C10.9307 21.7493 11.4467 22.0227 12 22.0227 12.5533 22.0227 13.0693 21.748 13.38 21.2907L17.4573 15.268C17.804 14.756 17.8387 14.0987 17.5493 13.552 17.26 13.0053 16.6947 12.6667 16.0773 12.6667Z"]],
};
const DUR = 950;
// Lúc nằm trên đất: đỉnh đứng yên nên mui = bep + 1,3 (lúc còn nhọn: + 1,6).
export default {
  y: "Đầu tam giác nặng trịch được rướn lên rồi rơi sụp xuống kéo thân giãn dài, đập xuống đất bẹp lùn ra hai bên, lôi đuôi tụt theo, rồi nẩy lên nhọn lại và nằm yên",
  spec: spec(DUR, tamGiac(DUR, HINH, {
    mui: "170S -3.2, 190L -3.2, 305F .7, 360O 3.7, 400L 3.7, 530O -1.5, 700S .5, 860S 0", duoi: "170S -.4, 230L -.4, 350F 1.6, 400O 3, 440L 3, 580S -.8, 740S .4, 870S 0",
    bep: "170S -.5, 190L -.5, 305F -.9, 360O 2.4, 400L 2.4, 520O -.7, 690S .4, 840S 0", phinh: "170S 0, 305F -.5, 360O 1.3, 400L 1.3, 520O -.4, 690S .2, 840S 0",
  }), { tron: true }),
  ve: veTamGiac([{ H: HINH, mau: [2, 1], mauDuo: 2, bep: true, ...VE }]),
};
