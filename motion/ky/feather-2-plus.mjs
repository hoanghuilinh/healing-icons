import { spec, track, net, mang, mo } from "./_dung.mjs";
const n4 = (v) => +v.toFixed(4);
// Giá trị của một track ("240G 0, 430O 4") tại t, để cộng dồn góc của các đoạn lông.
const bez = (c, x) => { if (!c) return x; const [a, b, d, e] = c.split(",").map(Number); let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (3 * (1 - m) ** 2 * m * a + 3 * (1 - m) * m * m * d + m ** 3 < x) lo = m; else hi = m; } return 3 * (1 - lo) ** 2 * lo * b + 3 * (1 - lo) * lo * lo * e + lo ** 3; };
const tai = (tr, t) => { const i = tr.findIndex((p, j) => j && t <= p[0]), [a, u, c] = tr[i - 1], [b, v] = tr[i]; return u + (v - u) * bez(c, (t - a) / (b - a || 1)); };
/** Uốn lông: khop là các khớp trên sống lông từ gốc bút ra ngọn, [x, y, góc, trượt?]. Đoạn sau xoay quanh khớp của mình và đi theo đoạn trước, nên góc cộng dồn thành đường cong; trượt (đơn vị, dương là ngắn lại) lùi đoạn dọc sống lông.
 * doan: động tác từng đoạn. mep(A, a, B, b): động tác cho mẩu nét từ A tới B, A đi theo đoạn a, B theo đoạn b (1.5 là trung bình của đoạn 1 và 2); mẩu chỉ xoay và dài ngắn dọc theo chính nó, nên các mẩu luôn nối khít và nét không đổi độ dày. */
export const uon = (dur, khop, [dx, dy] = [-Math.SQRT1_2, Math.SQRT1_2]) => {
  const N = Math.round((dur / 1000) * 60), kh = khop.map(([x, y, r, w]) => ({ x, y, r: track("r", r, dur), w: w && track("tx", w, dur) }));
  const khung = Array.from({ length: N + 1 }, (_, i) => {
    const t = (dur * i) / N;
    let g = 0, X = kh[0].x, Y = kh[0].y; // vị trí thật của khớp
    return { t, F: kh.map((k, j) => {
      const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180), w = k.w ? tai(k.w, t) : 0, p = kh[j - 1] ?? k, a = k.x - p.x + w * dx, b = k.y - p.y + w * dy;
      X += a * c - b * s; Y += a * s + b * c; g += tai(k.r, t);
      return { k, X, Y, g };
    }) };
  });
  const anh = ({ k, X, Y, g }, [x, y]) => { const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180); return [X + (x - k.x) * c - (y - k.y) * s, Y + (x - k.x) * s + (y - k.y) * c]; };
  const theo = (F, j, P) => { const a = anh(F[Math.floor(j)], P), b = anh(F[Math.ceil(j)], P); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  // Chỉ giữ mốc cần thiết: bỏ mốc nằm trên đường thẳng nối hai mốc bên cạnh (sai dưới 0,006 đơn vị hay 0,03 độ), bỏ cả track đứng yên.
  const gon = (m, e) => { const giu = new Set([0, N]), chia = (a, b) => { let x = 0, k = 0; for (let i = a + 1; i < b; i++) { const d = Math.abs(m[i][1] - m[a][1] - ((m[b][1] - m[a][1]) * (m[i][0] - m[a][0])) / (m[b][0] - m[a][0])); if (d > x) { x = d; k = i; } } if (x > e) { giu.add(k); chia(a, k); chia(k, b); } }; chia(0, N); return m.filter((_, i) => giu.has(i)); };
  const SAI = { r: 0.03, k: 0.03, sx: 0.001, sy: 0.001 }, n3 = (v) => +v.toFixed(3);
  const ghi = (o, f) => {
    const m = khung.map(({ t, F }) => [t, f(F)]);
    const day = Object.keys(m[0][1]).map((q) => [q, gon(m.map(([t, v]) => [t, v[q]]), SAI[q] ?? 0.008)]).filter(([, d]) => d.some(([, v]) => Math.abs(v - d[0][1]) > 1e-4));
    return { o: o.map(n4).join(" "), ...Object.fromEntries(day.map(([q, d]) => [q, d.map(([t, v]) => `${n3(t)}L ${n3(v)}`).join()])) };
  };
  return {
    doan: kh.map((k, j) => ghi([k.x, k.y], (F) => ({ tx: F[j].X - k.x, ty: F[j].Y - k.y, r: F[j].g }))),
    mep: (A, a, B, b) => {
      const l0 = Math.hypot(B[0] - A[0], B[1] - A[1]), ex = (B[0] - A[0]) / l0, ey = (B[1] - A[1]) / l0;
      return ghi(A, (F) => {
        const P = theo(F, a, A), Q = theo(F, b, B), q = Math.atan2(Q[1] - P[1], Q[0] - P[0]) - Math.atan2(ey, ex), h = Math.hypot(Q[0] - P[0], Q[1] - P[1]) / l0 - 1, c = Math.cos(q), s = Math.sin(q);
        const [m, n, u, v] = [1 + h * ex * ex, h * ex * ey, h * ex * ey, 1 + h * ey * ey], M = [c * m - s * n, s * m + c * n, c * u - s * v, s * u + c * v], sx = Math.hypot(M[0], M[1]), sy = (M[0] * M[3] - M[1] * M[2]) / sx;
        return { tx: P[0] - A[0], ty: P[1] - A[1], r: (Math.atan2(M[1], M[0]) * 180) / Math.PI, k: (Math.atan((M[0] * M[2] + M[1] * M[3]) / sx / sy) * 180) / Math.PI, sx, sy };
      });
    },
  };
};
const m2 = (c) => (c === 2 ? 'data-color="color-2" style="stroke:var(--hi-c2,currentColor)"' : 'stroke="currentColor"');
/** Mẩu nét đầu phẳng, và chấm tròn lót ở chỗ nối (nhỏ hơn nét một chút để mép không đậm lên) hay làm đầu tròn (r = .75). */
export const mau = (part, d, c = 1, day = 2) => `<path ${m2(c)} data-part="${part}" fill="none" stroke-width="${day}" stroke-linejoin="round" d="${d}"/>`;
export const cham = (part, d, c = 1, r = 0.71) => `<path ${m2(c)} data-part="${part}" fill="none" stroke-width="${2.6667 * r}" stroke-linecap="round" d="${d}h.0013"/>`;
// Lông feather-2 cắt ngang thành bốn đoạn ở ba khớp: gốc và ngọn giữ nguyên hình, hai mép ở giữa là các mẩu nét, lòng lông ở bản tô nằm lọt dưới nét nên không lộ khớp.
const doi = (d, x, y) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${n4(+a + x)} ${n4(+b + y)}`);
const cap = (tong) => (u) => [n4((tong + u) / 2), n4((tong - u) / 2)], TR = cap(18.2053), PH = cap(31.7947), moc = (tong) => (u) => cap(tong)(u).join(" ");
const tr = moc(18.2053), ph = moc(31.7947), trT = moc(16.792), phT = moc(33.2107), trL = moc(17.8667), phL = moc(32.1333), [U1, U2, U3] = [1.0667, 4.8, 8.5333];
/** Ba khớp trên sống lông của feather-2-plus. */
export const KHOP = [U1, U2, U3].map((u) => cap(25)(u));
/** Động tác của mọi bộ phận chiếc lông; (x, y) như longVu. */
export const dongLong = (dur, khop, x = 0, y = 0) => {
  const { doan: [goc, g1, g2, ngon], mep } = uon(dur, khop), q = ([a, b]) => [a + x, b + y];
  return { goc, g1, g2, ngon, t1: mep(q(TR(U1)), 0, q(TR(U2)), 1.5), t2: mep(q(TR(U2)), 1.5, q(TR(U3)), 3), p1: mep(q(PH(U1)), 0, q(PH(U2)), 1.5), p2: mep(q(PH(U2)), 1.5, q(PH(U3)), 3) };
};
const GOC = "L6.3333 12.976C6.3333 12.2693 6.6147 11.5907 7.1147 11.0907L", DUOI = "L13.9093 17.8853C13.4093 18.3853 12.7307 18.6667 12.024 18.6667", SONG = "M3.3333 21.6667L12.3333 12.6667";
const NGON = "L13.6267 4.5787C15.5027 2.7027 18.5453 2.7027 20.4213 4.5787C22.2973 6.4547 22.2973 9.4973 20.4213 11.3733L", NGONT = "L12.92 3.872C15.1827 1.6093 18.8653 1.6093 21.128 3.872C22.224 4.9693 22.828 6.4267 22.828 7.9773C22.828 9.528 22.224 10.9853 21.128 12.0827L";
const GOCT = `C13.0027 19.668 13.924 19.2867 14.616 18.5933L${phT(U1)}L${phL(U1)}L${phL(U1 + 2.6667)}L${trL(U1 + 2.6667)}L${trL(U1)}L${trT(U1)}L6.408 10.384C5.7147 11.0773 5.3333 11.9973 5.3333 12.9773`;
/** Bốn phần vẽ của chiếc lông, dời (x, y) so với feather-2-plus: feather-2-sparkle dùng lại. */
export const longVu = (x = 0, y = 0) => {
  const N = (p, d, c) => net(p, doi(d, x, y), c), M = (p, d, c) => mau(p, doi(d, x, y), c), C = (p, d, c, r) => cham(p, doi(d, x, y), c, r), T = (p, d, c) => mang(p, doi(d, x, y), c);
  const canh = (c, r) => [["t", tr], ["p", ph]].map(([k, f]) => M(`${k}1`, `M${f(U1)}L${f(U2)}`, c) + M(`${k}2`, `M${f(U2)}L${f(U3)}`, c) + C(`${k}1`, `M${f(U1)}`, c, r) + C(`${k}2`, `M${f(U2)}`, c, r) + C("ngon", `M${f(U3)}`, c, r)).join("");
  const nets = M("goc", `M6.3333 18.6667${GOC}${tr(U1)}M${ph(U1)}${DUOI}L11.9347 18.6667`) + C("goc", "M6.3333 18.6667", 1, 0.75) + C("goc", "M11.9347 18.6667", 1, 0.75) + N("goc", SONG) + canh() + M("ngon", `M${tr(U3)}${NGON}${ph(U3)}`);
  // Lòng lông: các tấm gối lên nhau, mép nằm dưới nét.
  const tam = (p, u, v, c) => T(p, `M${trL(u - 0.9333)}L${trL(v + 2.6667)}L${phL(v + 2.6667)}L${phL(u - 0.9333)}Z`, c), long = (c) => tam("g1", U1, U2, c) + tam("g2", U2, U3, c);
  return {
    outline: nets,
    "outline-duo": mo(0.3, T("goc", `M6.3333 18.6667${GOC}${tr(U1)}L${ph(U1)}${DUOI}L11.0467 18.6667Z`, 2), long(2), T("ngon", `M${tr(U3)}${NGON}${ph(U3)}Z`, 2)) + nets,
    fill: T("goc", `M5.3333 18.2533L2.6267 20.96C2.236 21.3507 2.236 21.984 2.6267 22.3747C2.8213 22.5693 3.0773 22.668 3.3333 22.668C3.5893 22.668 3.8453 22.5707 4.04 22.3747L13.2496 13.1664L9.7083 19.668L12.024 19.668${GOCT}Z`) + long() + canh(1, 0.74) + T("ngon", `M${trT(U3)}${NGONT}${phT(U3)}L${phL(U3)}L${phL(U3 - 2.6667)}L${trL(U3 - 2.6667)}L${trL(U3)}Z`),
    "fill-duo": mo(0.4, T("goc", `M5.3333 18.6707C5.3333 19.1143 5.6265 19.4781 6.0268 19.6087L11.2893 15.1276L9.2768 19.6705L12.024 19.668${GOCT}Z`, 2), long(2), canh(2, 0.74), T("ngon", `M${trT(U3)}${NGONT}${phT(U3)}L${phL(U3)}L${phL(U3 - 2.6667)}L${trL(U3 - 2.6667)}L${trL(U3)}Z`, 2)) + N("goc", SONG),
  };
};
const LONG = longVu(), CONG = "M4.3333 1.3333V7.3333M7.3333 4.3333H1.3333";
const DONG = dongLong(860, [
  [3.3333, 21.6667, "235G 0, 420O 3.8, 480G 3.8, 650G -1, 800G 0"],
  [...KHOP[0], "255G 0, 435O 3, 490G 3, 665G -1, 815G 0", "255G 0, 435O .4667, 490G .4667, 665G 0"],
  [...KHOP[1], "270G 0, 450O 3.2, 500G 3.2, 680G -1.1, 825G 0", "270G 0, 450O .3333, 500G .3333, 680G 0"],
  [...KHOP[2], "285G 0, 465O 3.4, 510G 3.4, 695G -1.2, 835G 0", "285G 0, 465O .2667, 510G .2667, 695G 0"],
]);
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật vào trong, chiếc lông dày bị hích ngả ra, ngọn cong theo trễ hơn rồi bật thẳng lại, đầu bút đứng yên một chỗ",
  spec: spec(860, {
    // Lông nằm chéo ngay hướng 45 độ của dấu, nên dấu chỉ to lên khi đã qua chéo góc.
    cong: { o: "4.3333 4.3333", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 600G 88.5, 740G 90", s: "140O .84, 170G .84, 300S .92, 420G 1.17, 460G 1.17, 610G .97, 750G 1", tx: "170G 0, 400G .6667, 460G .6667, 610G .0667, 750G 0", ty: "170G 0, 400G .6667, 460G .6667, 610G .0667, 750G 0" },
    ...DONG,
  }, { tron: true }),
  ve: { outline: LONG.outline + net("cong", CONG, 2), "outline-duo": LONG["outline-duo"] + net("cong", CONG), fill: LONG.fill + net("cong", CONG, 2), "fill-duo": LONG["fill-duo"] + net("cong", CONG) },
};
