import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-top-to-bottom-2: dòng trên, vách phải, dòng đáy là một con đường; mũi là xe chạy tới quãng s (0 ở đầu trái), vách bị đẩy ngang ra ngoài theo quả chuông quanh quãng c (chỉ đẩy ngang nên góc bo không gãy khúc). Mỗi khung hình một nấc vẽ sẵn, ngạnh vẽ liền trong nấc. =====
const R = 2.6667, Q = (Math.PI / 2) * R, MOC = [15.3333, 15.3333 + Q, 24 + Q, 24 + 2 * Q], HET = MOC[3] + 6, NGHI = [HET, 0, 24, 1, R], RONG = 11, NHIN = 6, so = (x) => `${+x.toFixed(2)}`, so1 = (x) => `${+x.toFixed(1)}`;
// Góc dưới nới rộng được (r): xe vào cua thì cua mở ra, qua rồi thắt lại như lúc nghỉ.
const moc = (r) => [MOC[0], MOC[1], MOC[1] + 11.3333 - r, MOC[1] + 11.3333 - r + (Math.PI / 2) * r], het = (r) => moc(r)[3] + 8.6667 - r;
const goc = (s, r) => {
  const M = moc(r);
  if (s <= M[0]) return [3 + s, 5, 1, 0];
  if (s <= M[1]) { const a = (s - M[0]) / R; return [18.3333 + R * Math.sin(a), 7.6667 - R * Math.cos(a), Math.cos(a), Math.sin(a)]; }
  if (s <= M[2]) return [21, 7.6667 + s - M[1], 0, 1];
  if (s <= M[3]) { const a = (s - M[2]) / r; return [21 - r + r * Math.cos(a), 19 - r + r * Math.sin(a), -Math.sin(a), Math.cos(a)]; }
  return [21 - r - (s - M[3]), 19, -1, 0];
};
const diem = (s, [, b, c, , r]) => { const [x, y] = goc(s, r), t = (s - c) / RONG, k = Math.abs(t) < 1 ? b * (1 - t * t) ** 2 : 0; return [x + k, y]; };
export const dao = (s, k) => { const p = diem(s - 0.02, k), q = diem(s + 0.02, k); return [(q[0] - p[0]) / 0.04, (q[1] - p[1]) / 0.04]; };
/** Hướng mũi: trên vách theo độ nghiêng trung bình của 6 đơn vị phía sau, từ gần cuối vách tới chỗ nghỉ thì quay dần sang trái đều theo quãng đường, không quay dồn ở góc bo (dồn thì quá 21 độ mỗi khung). */
export const huong = (k) => { let u = 0, v = 0; const M = moc(k[4]), dau = M[2] - -0.2, S = Math.min(k[0], dau); for (let i = 0; i < 10; i++) { const d = dao(S - (NHIN * (i + 0.5)) / 10, k); u += d[0]; v += d[1]; } const w = Math.min(1, Math.max(0, (k[0] - dau) / (M[3] + 3.3 - dau))); return Math.atan2(v, u) * (1 - w) + Math.PI * w; };
// Viết bằng bước tương đối, hai số lẻ cho nét (một số lẻ thì nét cong gãy khúc), một số lẻ cho nền vì nằm khuất dưới nét. but: { q: điểm đang đứng, di(chữ, các điểm): đoạn vẽ }.
const gonSo = (V, f) => V.map((x) => f(x).replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
const but = (q, f) => ({ q, di(c, P) { const W = P.map((p) => p.map((x) => +f(x))), r = c + gonSo(W.flatMap(([x, y]) => [x - this.q[0], y - this.q[1]]), f); this.q = W.at(-1); return r; } });
const duong = (k, f = so) => {
  const S = k[0], M = moc(k[4]), N = [...M, ...(k[1] ? [(M[1] + M[2]) / 2] : []), S].filter((s) => s <= S).sort((a, b) => a - b), B = but([3, 5], f); let d = "M3 5", T = 0;
  for (const s of N) {
    if (s - T < 0.05) continue;
    const h = s - T, [p, r, a, b] = [diem(T, k), diem(s, k), dao(T, k), dao(s, k)], giua = [0.25, 0.5, 0.75].map((i) => diem(T + h * i, k));
    d += giua.every((g, i) => Math.hypot(g[0] - p[0] - ((r[0] - p[0]) * (i + 1)) / 4, g[1] - p[1] - ((r[1] - p[1]) * (i + 1)) / 4) < 0.04) ? B.di("l", [r]) : B.di("c", [[p[0] + (a[0] * h) / 3, p[1] + (a[1] * h) / 3], [r[0] - (b[0] * h) / 3, r[1] - (b[1] * h) / 3], r]);
    T = s;
  }
  return [d, B];
};
const xe = (k) => { const [d, B] = duong(k), [x, y] = B.q, h = huong(k), c = (b) => [x + 4.2426 * k[3] * Math.cos(h + b), y + 4.2426 * k[3] * Math.sin(h + b)]; return d + B.di("m", [c(2.3562)]) + B.di("l", [[x, y]]) + B.di("l", [c(-2.3562)]); };
const nen = (k) => { const [d, B] = duong(k, so1); return `${d}V${so1(Math.min(19.3, B.q[1] + 0.3))}H2.67V5Z`; };
const TOI = 18;
/** s: xe lùi (âm) hay vượt; phinh, cho: đường phình ra ngoài mấy đơn vị, quanh quãng nào (dời từ 24, giữa vách); canh: ngạnh nhỏ đi (âm); giua: đầu phải dòng giữa dời; gach: kênh của mẩu gạch. Mọi mốc viết bằng số khung 60 Hz. */
export const omCua = (dur, { s, phinh, cho, canh, cua, giua, gach }, sai = 0.46, yen = 0.14) => {
  const F = [s, phinh, cho, canh, cua].map((m) => doc("tx", k60(m), dur)), G = k60(giua), g = doc("tx", G, dur);
  const Z = gomNac(dur, (t) => { const k = F.map((f, i) => NGHI[i] + f(t)); k[0] += het(k[4]) - HET; return k; }, NGHI, (p, q) => { const a = diem(p[0], p), b = diem(q[0], q); return Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), 2.6 * Math.abs(huong(p) - huong(q)), Math.abs(p[1] - q[1]), 0.12 * Math.abs(p[2] - q[2]) * Math.abs(p[1]), 4 * Math.abs(p[3] - q[3]), 0.4 * Math.abs(p[4] - q[4])); }, "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ...Z.parts, yen: yenNghi(dur), giua: gon({ o: "12 12", op: hienDong(dur), d: gonMoc((t) => (1 - (13.3333 + g(t)) / TOI) / 1.01, dur, 0.002, nutCua(G), 0, 4) }), gach: { o: "3 19", ...Object.fromEntries(Object.entries(gach).map(([k, v]) => [k, k === "o" ? v : k60(v)])) } }, { tron: true }) };
};
const MUI = "M15.3333 16 12.3333 19 15.3333 22", RAY = "M3 5H18.3333c1.4733 0 2.6667 1.1933 2.6667 2.6667v8.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667h-6", NEN = "M21 16.7733V7.2267C21 5.8128 19.8539 4.6667 18.44 4.6667L2.6667 4.6667V19.3333H18.44C19.8539 19.3333 21 18.1872 21 16.7733Z";
const TO = "M18.3333 4H3c-.552 0-1 .448-1 1s.448 1 1 1H18.3333c.9187 0 1.6667.748 1.6667 1.6667v8.6667c0 .9187-.748 1.6667-1.6667 1.6667h-3.5853l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h3.5853c2.0227 0 3.6667-1.644 3.6667-3.6667V7.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
export const veCua = (nac) => {
  const gach = net("gach", "M3 19H8.3333"), giua = (c) => net("yen", "M3 12H16.3333", c) + net("giua", `M3 12H${3 + TOI}`, c, AN), chay = (c) => netNac(nac, "n", xe, c), nghi = (c) => net("ny", RAY, c) + net("ny", MUI, c);
  return {
    outline: gach + giua(1) + nghi(2) + chay(2), "outline-duo": mo(0.3, mang("ny", NEN, 2), netNac(nac, "n", nen, 2).replace(/fill="none"[^>]*?style="[^"]*"/, 'style="fill:var(--hi-c2,currentColor)"')) + gach + giua(1) + nghi(1) + chay(1),
    fill: gach + giua(1) + mang("ny", TO, 2) + chay(2), "fill-duo": mo(0.4, giua(2)) + gach + mang("ny", TO) + chay(1),
  };
};
const B = omCua(900, {
  s: "11S -12.5, 13L -12.5, 24S 1, 31L 1, 42S -.3, 51S 0", phinh: "10S -1.4, 14L -1.4, 25S 1.9, 31L 1.9, 42S -.5, 51S 0", cho: "10S 0, 13L 0, 21S 2, 41L 2, 51S 0", cua: "1L 0, 6S 2.9, 22L 2.9, 33S 0", canh: "1L 0, 5S -.15, 17L -.15, 23S 0",
  giua: "1L 0, 8S -2.4, 15L -2.4, 24S 1.9, 31L 1.9, 42S -.5, 51S 0", gach: { tx: "22L 0, 26O -.5, 43S 0" },
});
export default {
  y: "Xe ôm cua: mũi lùi ngược lên lưng vách, vách oằn vào ghì lại, rồi lao vút xuống quẹo gấp góc dưới, vách bị ly tâm hất phình ra ngoài hút dòng giữa giạt theo, mũi phanh kịp sát mẩu gạch rồi vách đàn hồi về thẳng",
  spec: B.spec, ve: veCua(B.nac),
};
