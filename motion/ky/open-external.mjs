import { spec, mo, khoet } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doi } from "./focus.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
// ===== Dùng chung cho năm icon open-*: mũi tên luôn giữ khe với dáng đang hiện =====
// Dáng chỉ đổi theo khung 60 Hz còn mũi tên chạy liên tục, nên lúc đổi dáng phải tính khe với cả dáng trước lẫn dáng sau và cho mũi tên mốc riêng ở đó; nhờ vậy màn 75, 90, 120, 144 Hz cũng không thấy mũi đâm vào vật.
/** Điểm dọc một đường chỉ có M H V L C Q A Z tuyệt đối (cung tròn), cách nhau chừng 0,2. */
const diemDuong = (d) => {
  const R = []; let x = 0, y = 0, x0 = 0, y0 = 0; const ke = (f, l) => { const n = Math.max(1, Math.ceil(l / 0.2)); for (let i = 1; i <= n; i++) R.push(f(i / n)); }, toi = (a, b) => { const p = x, q = y; ke((u) => [p + (a - p) * u, q + (b - q) * u], Math.hypot(a - p, b - q)); x = a; y = b; };
  for (const [, c, so] of d.matchAll(/([MHVLCQAZ])([^MHVLCQAZ]*)/g)) {
    const v = (so.match(/-?(?:\d*\.\d+|\d+)/g) ?? []).map(Number), n = { M: 2, H: 1, V: 1, L: 2, C: 6, Q: 4, A: 7 }[c];
    if (c === "Z") { toi(x0, y0); continue; }
    for (let i = 0; i < v.length; i += n) {
      const w = v.slice(i, i + n), p = [x, y];
      if (c === "M") { [x, y] = w; x0 = x; y0 = y; R.push([x, y]); } else if (c === "H") toi(w[0], y); else if (c === "V") toi(x, w[0]); else if (c === "L") toi(...w);
      else if (c === "A") { const [r0, , , lon, quet, a, b] = w, l = Math.hypot(a - x, b - y), r = Math.max(r0, l / 2), h = Math.sqrt(Math.max(0, r * r - (l * l) / 4)) * (lon === quet ? -1 : 1), cx = (x + a) / 2 - (h * (b - y)) / (l || 1), cy = (y + b) / 2 + (h * (a - x)) / (l || 1), g = Math.atan2(y - cy, x - cx); let e = Math.atan2(b - cy, a - cx) - g; if (quet && e < 0) e += 2 * Math.PI; if (!quet && e > 0) e -= 2 * Math.PI; ke((u) => [cx + r * Math.cos(g + e * u), cy + r * Math.sin(g + e * u)], Math.abs(e) * r); x = a; y = b; }
      else { const P = [p, ...Array.from({ length: n / 2 }, (_, j) => [w[2 * j], w[2 * j + 1]])], be = (u) => { let Q = P; while (Q.length > 1) Q = Q.slice(1).map((z, j) => z.map((k, m) => Q[j][m] + (k - Q[j][m]) * u)); return Q[0]; }; ke(be, Math.hypot(P.at(-1)[0] - x, P.at(-1)[1] - y) * 1.3); [x, y] = P.at(-1); }
    }
  }
  return R;
};
/** Nấc có trễ: chỉ sang dáng mới khi lệch quá 0,8 nấc, đoạn lắng (từ 62% thời gian) nấc to gấp rưỡi, nên không có hai dáng gần trùng nhau. Chỉ đưa cho `dangNe`, vì nó gọi lần lượt theo thời gian. */
export const giuNac = (dur, f, nac) => { let g = null; return (t) => { const v = f(t), k = t > dur * 0.62 ? 1.5 : 1, q = v.map((x, i) => +(Math.round(x / nac[i]) * nac[i]).toFixed(3) + 0); if (!g || q.every((x) => !x) || v.some((x, i) => Math.abs(x - g[i]) > 0.8 * k * nac[i])) g = q; return g; }; };
/** Mũi tên như `tenKeo` (mui, duoi, cup), nhưng chóp và đuôi là bộ phận con của `chop`, và mũi luôn cách mọi `khoi` ít nhất `cham`.
 * khoi: [{ P: kết quả dangNe, ve: hàm vẽ dáng, day: nửa nét (1, mảng tô không viền thì 0), dich: (t) => [x, y] khối đang dời, moc: dãy mốc của nó, loc: điểm nào của khối được tính, dau: "mui" (đầu mũi bị đẩy lùi) hoặc "duoi" (đuôi bị đẩy tới trước) }].
 * Trả { bp, mui, duoi, DOI }; phu: thêm thân khác `can` tính từ đuôi và hình T khác. */
export const tenNe = (dur, T, ten, khoi, cham = 0.3) => {
  const [x, y] = T.chop, [p, q] = T.duoi, l = Math.hypot(x - p, y - q), [a, b] = [(x - p) / l, (y - q) / l], [M0, D0, C] = ["mui", "duoi", "cup"].map((k) => (ten[k] ? doc("tx", ten[k], dur) : () => 0)), F = {}, KH = [];
  for (const { P, ve, day = 1, dich = () => [0, 0], loc = () => true, dau = "mui" } of khoi) for (const [n, v] of P.hinh) {
    const o = P.bp[n].op?.split(", ").map((m) => m.split("L ").map(Number)) ?? [[0, 1]], D = []; let s0 = o[0][1] ? 0 : null;
    o.forEach(([t, u], i) => { if (i && u && !o[i - 1][1]) s0 = o[i - 1][0]; if (i && !u && o[i - 1][1]) { D.push([s0, t]); s0 = null; } }); if (s0 !== null) D.push([s0, dur]);
    KH.push({ D, P: diemDuong(ve(v)).filter(loc), day, dich, dau });
  }
  // Khối dời thì có thêm mốc lúc nó vừa chuyển động, kẻo mũi đi thẳng qua chỗ khối còn đứng yên.
  const DOI = [...new Set([...KH.flatMap(({ D }) => D.flat()), ...khoi.flatMap(({ moc }) => (moc ? moc.split(", ").map(parseFloat).flatMap((t) => [t, t + 4]) : []))])].filter((t) => t > 2 && t < dur - 3);
  const khe = (t, dau, diem) => { let m = 99; for (const k of KH) { if (k.dau !== dau || !k.D.some(([c, d]) => t >= c - 0.01 && t <= d + 0.01)) continue; const [u, v] = k.dich(t); let n = 1e4; for (const [c, d] of k.P) for (const [e, f] of diem) { const z = (c + u - e) ** 2 + (d + v - f) ** 2; if (z < n) n = z; } m = Math.min(m, Math.sqrt(n) - 1 - k.day); } return m; };
  const dauTen = (t, m) => { const X = x + a * m, Y = y + b * m; return [[X, Y], ...T.canh.flatMap(([e, f]) => { const h = (Math.sign((e - x) * -b + (f - y) * a) * C(t) * Math.PI) / 180, u = (e - x) * Math.cos(h) - (f - y) * Math.sin(h), v = (e - x) * Math.sin(h) + (f - y) * Math.cos(h); return [0.25, 0.5, 0.75, 1].map((w) => [X + u * w, Y + v * w]); })]; }, duoiTen = (m) => [[p + a * m, q + b * m]];
  const giai = (ten_, g, dau, diem, h) => { const nho = new Map(); return (t) => { if (nho.has(t)) return nho.get(t); let v = g(t); if (t > 2 && t < dur - 3 && KH.some((k) => k.dau === dau) && khe(t, dau, diem(t, v)) < cham) { let c = 0, d = 0.1; while (d < 4 && khe(t, dau, diem(t, v + h * d)) < cham) { c = d; d += 0.1; } for (let i = 0; i < 8; i++) { const z = (c + d) / 2; if (khe(t, dau, diem(t, v + h * z)) < cham) c = z; else d = z; } v += h * d; } nho.set(t, v); return v; }; };
  const mui = giai("mui", M0, "mui", dauTen, -1), duoi = giai("duoi", D0, "duoi", (_, m) => duoiTen(m), 1), o = `${x} ${y}`, op = yenDong(dur), M = [1, 2, dur - 3, dur - 2, ...DOI], DU = 14;
  const than = (dai, u) => ({ ...khung(dur, o, "chop", (t) => ({ d: (1 - (dai + mui(t) - u(t)) / (dai + DU)) / 1.01 }), M), op: op.dong });
  const canh = ([e, f]) => khung(dur, o, "chop", (t) => ({ r: Math.sign((e - x) * -b + (f - y) * a) * C(t) }));
  return { bp: { chop: khung(dur, o, undefined, (t) => ({ ...(a ? { tx: a * mui(t) } : {}), ...(b ? { ty: b * mui(t) } : {}) }), M), canhA: canh(T.canh[0]), canhB: canh(T.canh[1]), cany: { o, op: op.yen }, can: than(l, duoi) }, mui, duoi, than, DOI };
};
// ===== Tờ trước là miếng dán: mũi tên đội góc trên phải bóc nó khỏi tờ sau =====
// Mọi quãng tính trên mỗi trục, dương là về phía trên phải: a góc trên phải, b hai góc bên, c góc dưới trái của tờ trước (góc còn dính thì tụt lại). Tờ trước là một đường liền, mỗi độ giãn một dáng.
const s = (n) => +n.toFixed(2), B = 2.6667, T = { chop: [17, 7], canh: [[13, 7], [17, 11]], duoi: [12, 12] };
const to = ([u, v]) => boGoc([[7.6667, 3], [21 + u, 3 - u], [21, 16.3333], [7.6667 + v, 16.3333 - v]], [B, B, B, B], B, true);
/** Tờ sau hở góc: hai đầu nét dài tới đúng mép tờ trước, e là quãng tờ trước đã dạt ra. */
const sau = ([e]) => `M16.33 ${s(16.3333 - e)}V18.33A2.67 2.67 0 0 1 13.67 21H5.67A2.67 2.67 0 0 1 3 18.33V10.33A2.67 2.67 0 0 1 5.67 7.67H${s(7.6667 + e)}`;
const SAU = "M5.67 7.67H13.67A2.67 2.67 0 0 1 16.33 10.33V18.33A2.67 2.67 0 0 1 13.67 21H5.67A2.67 2.67 0 0 1 3 18.33V10.33A2.67 2.67 0 0 1 5.67 7.67Z";
/** a, b, c như trên; lui: tờ sau giật lùi về dưới trái; ten: mốc mũi tên (mui, duoi dọc đường chéo). */
export const boc = (dur, { a, b, c, lui }, ten) => {
  const [A, M, C, L] = [a, b, c, lui].map((m) => doc("tx", m, dur)), P = dangNe(dur, "t", giuNac(dur, (t) => [A(t) - M(t), C(t) - M(t)], [0.2, 0.2]), [0.1, 0.1], { up: "truoc", tranh: [b] });
  const ho = (t) => { const r = L(t), m = M(t), v = C(t) - m, f = Math.min(1, Math.max(0, (4.6667 + r + m) / (13.3333 - v))); const e = m + v * f + r; return Math.abs(e) < 0.05 ? 0 : e - 0.3; }, Q = dangNe(dur, "s", giuNac(dur, (t) => [ho(t)], [0.3]), [0.1], { up: "nen", tranh: [lui] });
  const K = tenNe(dur, T, ten, [{ P, ve: to, dich: (t) => [M(t), -M(t)], moc: b }]);
  const vien = lopDang(P, to, "net") + lopDang(Q, sau, "net"), dac = (c) => lopDang(P, to, "dac", c), che = (w) => dac("#000").replace('stroke-width="2"', `stroke-width="${w}"`);
  const tam = (c) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="nen" stroke-width="2" style="fill:${c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"};stroke:${c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"}" d="${SAU}"/>`;
  return {
    spec: spec(dur, { ...P.bp, ...Q.bp, truoc: { o: "12 12", tx: b, ty: doi(b, (v) => -v) }, nen: { o: "12 12", tx: doi(lui, (v) => -v), ty: lui }, ...nhe(K.bp) }, { tron: true }),
    ve: {
      outline: vien + veTen(T, 2), "outline-duo": mo(0.3, lopDang(P, to, "mang", 2)) + vien + veTen(T, 1),
      fill: khoet(che(6), tam(2), "s") + khoet(veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), dac(1), "t"),
      "fill-duo": mo(0.4, dac(2)) + khoet(che(2), tam(2), "s") + veTen(T, 1),
    },
  };
};
export default {
  y: "Tờ trước là miếng dán đè trên tờ sau: mũi tên lùi lấy đà ép cả tờ dán xuống, rồi húc vào góc trên phải kéo góc ấy nhọn ra trước, góc dưới trái còn dính lôi tờ sau theo một chút rồi bựt ra, tờ sau bật lùi, hai tờ hở hẳn nhau, rồi tờ dán vỗ về chỗ",
  ...boc(900, {
    a: "160S -1.1, 266.7L -1.1, 375O 1.6, 470S 1.5, 490L 1.5, 690G -.3, 830G 0", b: "160S -1.1, 272L -1.1, 395O 1.5, 490L 1.5, 690G -.3, 830G 0", c: "160S -1.1, 325L -1.1, 430O 1.5, 490L 1.5, 690G -.3, 830G 0",
    lui: "283L 0, 328S -.5, 430O 1.6, 500L 1.5, 660S 0, 725O .45, 850S 0",
  }, {
    mui: "160S -3, 205L -3, 266.7F .68, 390O 4.1, 420L 4.1, 690G -.6, 830G 0", duoi: "160S -2, 210L -2, 285F .4, 400O 3.2, 440L 3.2, 700G -.5, 840G 0",
  }),
};
