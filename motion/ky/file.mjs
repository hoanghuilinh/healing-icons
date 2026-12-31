import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
// Dùng chung cho cả họ file-*: trang giấy và góc giấy gập quanh nếp chéo.
// Góc gập quanh nếp chéo: 1 gập vào trong (hình nghỉ), 0 dựng đứng, -1 mở phẳng ra ngoài; đi đều theo góc lật thật, bề rộng nhìn thấy là sin của góc.
const bez = (e, x) => { if (!e) return x; const [a, b, c, d] = e.split(",").map(Number); let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (3 * (1 - m) ** 2 * m * a + 3 * (1 - m) * m * m * c + m ** 3 < x) lo = m; else hi = m; } return 3 * (1 - lo) ** 2 * lo * b + 3 * (1 - lo) * lo * lo * d + lo ** 3; };
/** Giá trị của một track lúc t. */
export const tai = (tr, t) => { const i = tr.findIndex((m) => t <= m[0]); if (i < 1) return tr[0][1]; const [a, u, e] = tr[i - 1], [b, v] = tr[i]; return u + (v - u) * bez(e, (t - a) / (b - a)); };
const MO = 0.2, DO = 180 / Math.PI;
/** Bộ phận tính sẵn theo từng khung 60 hình/giây: f(t) trả về các kênh. */
export const khung = (dur, o, up, f, them = []) => { const n = Math.round(dur * 0.06), T = [...Array.from({ length: n + 1 }, (_, i) => +((dur * i) / n).toFixed(2)), ...them].sort((a, b) => a - b).filter((t, i, m) => !i || t > m[i - 1]); return { o, up, ...Object.fromEntries(Object.keys(f(0)).map((k) => [k, T.map((t) => `${t}L ${f(t)[k].toFixed(4)}`).join(", ")])) }; };
/** Các bộ phận của góc gập. Hai cạnh góc (g1, g2) chỉ quay và dài ngắn dọc thân, cung bo (gb, gc) chỉ trượt, nên nét luôn đủ dày; các mảng (gm, gn, lo, gd) co quanh nếp gấp. */
export const gap = (dur, goc, up = "than") => {
  const tr = track("s", goc, dur), S = (t) => { const u = tai(tr, t); return Math.abs(u) > 1 ? u : Math.sin((u * Math.PI) / 2); };
  const canh = ([ox, oy], [px, py], nghi, truc) => khung(dur, `${ox} ${oy}`, up, (t) => {
    const s = S(t), dx = px - ox, dy = py - oy, h = ((s - 1) * (dy - dx)) / 2, x = dx - h, y = dy + h;
    return { r: ((Math.atan2(y, x) * DO - nghi + 540) % 360) - 180, [truc]: Math.hypot(x, y) / Math.hypot(dx, dy) };
  });
  // Lúc góc giấy gần dựng đứng (dưới MO) các mảng tắt hẳn trong 1 ms, giữ nguyên dáng, để không để lại vệt mờ.
  const qua = Array.from({ length: dur - 1 }, (_, t) => t + 1).filter((t) => Math.abs(S(t)) > MO !== Math.abs(S(t - 1)) > MO).flatMap((t) => [t - 1, t]);
  const co = (o, f, dk) => khung(dur, o, up, (t) => {
    const s0 = f(S(t)), s = Math.abs(s0) < MO ? Math.sign(s0 || 1) * MO : s0, a = (1 + s) / 2, b = (1 - s) / 2, sx = Math.hypot(a, b);
    return { r: Math.atan2(b, a) * DO, k: Math.atan((b * (1 + s)) / s) * DO, sx, sy: s / sx, op: dk(S(t)) ? 1 : 0 };
  }, qua);
  // Cung bo ở đỉnh góc chỉ trượt vuông góc với nếp gấp; qua nếp thì đổi sang cung cong phía ngoài.
  const cung = (dk) => khung(dur, "14.3333 2.4693", up, (t) => { const h = (S(t) - 1) * 2.2667; return { tx: -h, ty: h, op: dk(S(t)) ? 1 : 0 }; });
  return {
    g1: canh([14.3333, 2.4693], [14.3333, 5.25], 90, "sy"), g2: canh([20.2133, 8.3333], [11.75, 8.3333], 180, "sx"),
    gb: cung((s) => s > -MO), gc: cung((s) => s < MO), gm: co("14.3333 2.4693", (s) => s, (s) => s > MO),
    lo: co("14 3.4267", (s) => s, (s) => s > MO), gd: co("14.6667 1.508", (s) => s, (s) => Math.abs(s) > MO),
    ...(Math.min(...tr.map((m) => m[1])) < 0 ? { gn: co("14.3333 2.4693", (s) => s, (s) => s < -MO), gt: co("15.4307 2.0173", (s) => -s, (s) => s < -MO) } : {}),
  };
};
/** Nét góc gập của hai bản Outline. */
export const netGoc = (c) => net("g1", "M14.3333 2.4693V7", c) + net("g2", "M20.2133 8.3333H15.6667", c) + net("gb", "M14.3333 7a1.3333 1.3333 0 0 0 1.3333 1.3333", c) + net("gc", "M14.3333 7a1.3333 1.3333 0 0 1 1.3333 1.3333", c, AN);
const TAM = "M14.3333 2.4693V7a1.3333 1.3333 0 0 0 1.3333 1.3333H20.2133z";
const VIEN = "M3.6667 19V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.448c.3533 0 .6933 .14 .9427 .3907l5.2187 5.2187c.2507 .2507 .3907 .5893 .3907 .9427v10.1147c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667Z";
const TRANG = "M20.6493 7.236L15.4307 2.0173C14.9893 1.576 14.404 1.3333 13.7813 1.3333H6.3333C4.3107 1.3333 2.6667 2.9773 2.6667 5V19C2.6667 21.0227 4.3107 22.6667 6.3333 22.6667H17.6667C19.6893 22.6667 21.3333 21.0227 21.3333 19V8.8853C21.3333 8.2627 21.0907 7.676 20.6493 7.236Z";
/** Nền màu nhạt của Outline Duo: cả trang trừ mặt góc đang gập (và trừ khoảng hở quanh dấu phụ). */
export const nenDuo = (ho = "") => khoet(den("gm", TAM) + ho, mang("than", VIEN, 2, 'opacity=".3"'), "n");
/** Trang giấy tô đặc: lo là lỗ góc gập và các dòng chữ khoét. */
export const trangTo = (ho = "") => khoet(den("lo", "M14 3.4387c.012-.0053.0053-.0013.0173-.0067l5.2293 5.228-.0027.0067h-3.9093c-.7333 0-1.3333-.6-1.3333-1.3333z") + ho, mang("than", TRANG), "f");
export const trangDuo = (ho = "") => (ho ? khoet(ho, mang("than", TRANG, 2, 'opacity=".4"'), "d") : mang("than", TRANG, 2, 'opacity=".4"')) + mang("gd", "M21.1588 8.0013H16C15.2667 8.0013 14.6667 7.4013 14.6667 6.668V1.508C14.9493 1.6241 15.2091 1.7957 15.4293 2.016L20.6493 7.236C20.8703 7.4569 21.0424 7.7176 21.1588 8.0013Z");
/** Một nét đen trong mặt nạ. */
export const netDen = (part, d, w = 2, them = "") => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${them}/>`;

// Ba dòng chữ chỉ có lúc chạy (hình nghỉ không có), cùng chỗ và cùng cỡ với dòng chữ của các icon file-*.
const DUR = 920, DONG = [["c1", "M7.6667 9H10.3333", 170, 130], ["c2", "M7.6667 13H16.3333", 215, 190], ["c3", "M7.6667 17H13.6667", 275, 165]];
const chu = (f) => DONG.map(([n, d]) => f(n, d)).join("");
const dong = Object.fromEntries(DONG.map(([n, , a, dai], i) => { const b = 635 - i * 25; return [n, { o: "7.6667 13", up: "than", d: `0L 1, ${a}L 1, ${a + dai}O 0, ${b}L 0, ${b + 130}G 1`, op: `0L 0, ${a}L 0, ${a + 1}L 1, ${b + 122}L 1, ${b + 123}L 0` }]; }));
export default {
  y: "Góc giấy gập lật mở ra ngoài cho trang phẳng lại, các dòng chữ chạy ra lần lượt, rồi góc giấy sập về nếp cũ",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: "105O 3, 385G -6, 445L -6, 600F 0, 680O 2.2, 840G 0" },
    ...gap(DUR, "105O 1.12, 390S -1, 440L -1, 605L 1, 670O .6, 800G 1"),
    ...dong,
  }, { tron: true }),
  ve: {
    outline: netGoc(2) + net("than", VIEN) + chu((n, d) => net(n, d, 1, AN)),
    "outline-duo": nenDuo() + mo(0.3, mang("gn", TAM, 2, AN)) + netGoc(1) + net("than", VIEN) + chu((n, d) => net(n, d, 1, AN)),
    fill: trangTo(chu((n, d) => netDen(n, d, 2, AN))) + mang("gt", "M17.2 1.3333H18.9333C20.2667 1.3333 21.3333 2.4 21.3333 3.7333V5.4667Z", 1, AN),
    "fill-duo": trangDuo() + chu((n, d) => net(n, d, 1, AN)),
  },
};
