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
  const cung = (dk) => khung(dur, "10.75 1.852", up, (t) => { const h = (S(t) - 1) * 1.7; return { tx: -h, ty: h, op: dk(S(t)) ? 1 : 0 }; });
  return {
    g1: canh([10.75, 1.852], [10.75, 5.25], 90, "sy"), g2: canh([15.16, 6.25], [11.75, 6.25], 180, "sx"),
    gb: cung((s) => s > -MO), gc: cung((s) => s < MO), gm: co("10.75 1.852", (s) => s, (s) => s > MO),
    lo: co("10.5 2.57", (s) => s, (s) => s > MO), gd: co("11 1.131", (s) => s, (s) => Math.abs(s) > MO),
    ...(Math.min(...tr.map((m) => m[1])) < 0 ? { gn: co("10.75 1.852", (s) => s, (s) => s < -MO), gt: co("11.573 1.513", (s) => -s, (s) => s < -MO) } : {}),
  };
};
/** Nét góc gập của hai bản Outline. */
export const netGoc = (c) => net("g1", "M10.75 1.852V5.25", c) + net("g2", "M15.16 6.25H11.75", c) + net("gb", "M10.75 5.25a1 1 0 0 0 1 1", c) + net("gc", "M10.75 5.25a1 1 0 0 1 1 1", c, AN);
const TAM = "M10.75 1.852V5.25a1 1 0 0 0 1 1H15.16z";
const VIEN = "M2.75 14.25V3.75c0-1.105 .895-2 2-2h5.586c.265 0 .52 .105 .707 .293l3.914 3.914c.188 .188 .293 .442 .293 .707v7.586c0 1.105-.895 2-2 2H4.75c-1.105 0-2-.895-2-2Z";
const TRANG = "M15.487 5.427L11.573 1.513C11.242 1.182 10.803 1 10.336 1H4.75C3.233 1 2 2.233 2 3.75V14.25C2 15.767 3.233 17 4.75 17H13.25C14.767 17 16 15.767 16 14.25V6.664C16 6.197 15.818 5.757 15.487 5.427Z";
/** Nền màu nhạt của Outline Duo: cả trang trừ mặt góc đang gập (và trừ khoảng hở quanh dấu phụ). */
export const nenDuo = (ho = "") => khoet(den("gm", TAM) + ho, mang("than", VIEN, 2, 'opacity=".3"'), "n");
/** Trang giấy tô đặc: lo là lỗ góc gập và các dòng chữ khoét. */
export const trangTo = (ho = "") => khoet(den("lo", "M10.5 2.579c.009-.004.004-.001.013-.005l3.922 3.921-.002.005h-2.932c-.55 0-1-.45-1-1z") + ho, mang("than", TRANG), "f");
export const trangDuo = (ho = "") => (ho ? khoet(ho, mang("than", TRANG, 2, 'opacity=".4"'), "d") : mang("than", TRANG, 2, 'opacity=".4"')) + mang("gd", "M15.8691 6.00098H12C11.45 6.00098 11 5.55098 11 5.00098V1.13101C11.212 1.21806 11.4068 1.34677 11.572 1.512L15.487 5.427C15.6527 5.59266 15.7818 5.7882 15.8691 6.00098Z");
/** Một nét đen trong mặt nạ. */
export const netDen = (part, d, w = 1.5, them = "") => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${them}/>`;

// Ba dòng chữ chỉ có lúc chạy (hình nghỉ không có), cùng chỗ và cùng cỡ với dòng chữ của các icon file-*.
const DUR = 920, DONG = [["c1", "M5.75 6.75H7.75", 170, 130], ["c2", "M5.75 9.75H12.25", 215, 190], ["c3", "M5.75 12.75H10.25", 275, 165]];
const chu = (f) => DONG.map(([n, d]) => f(n, d)).join("");
const dong = Object.fromEntries(DONG.map(([n, , a, dai], i) => { const b = 635 - i * 25; return [n, { o: "5.75 9.75", up: "than", d: `0L 1, ${a}L 1, ${a + dai}O 0, ${b}L 0, ${b + 130}G 1`, op: `0L 0, ${a}L 0, ${a + 1}L 1, ${b + 122}L 1, ${b + 123}L 0` }]; }));
export default {
  y: "Góc giấy gập lật mở ra ngoài cho trang phẳng lại, các dòng chữ chạy ra lần lượt, rồi góc giấy sập về nếp cũ",
  spec: spec(DUR, {
    than: { o: "9 17", r: "105O 3, 385G -6, 445L -6, 600F 0, 680O 2.2, 840G 0" },
    ...gap(DUR, "105O 1.12, 390S -1, 440L -1, 605L 1, 670O .6, 800G 1"),
    ...dong,
  }, { tron: true }),
  ve: {
    outline: netGoc(2) + net("than", VIEN) + chu((n, d) => net(n, d, 1, AN)),
    "outline-duo": nenDuo() + mo(0.3, mang("gn", TAM, 2, AN)) + netGoc(1) + net("than", VIEN) + chu((n, d) => net(n, d, 1, AN)),
    fill: trangTo(chu((n, d) => netDen(n, d, 1.5, AN))) + mang("gt", "M12.9 1H14.2C15.2 1 16 1.8 16 2.8V4.1Z", 1, AN),
    "fill-duo": trangDuo() + chu((n, d) => net(n, d, 1, AN)),
  },
};
