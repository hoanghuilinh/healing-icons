import { spec, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nacTheo } from "./redo-2.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Giọt lỏng: các giọt tròn trên trục dọc x = 12 gần nhau thì kéo cổ dính liền, xa nhau thì cổ thắt dần rồi đứt. Lúc dính vẽ cả cụm bằng một nét kín cho mỗi khung hình. =====
const R = 1.6667, NHA = { t: 4.3333, g: 12, p: 19.6667 }, s = (n) => `${+n.toFixed(1)}`.replace(/^(-?)0\./, "$1."), noi = (V) => V.map(s).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** Hoà mềm hai khoảng cách: hai giọt cách nhau dưới k/2 thì dính. */
const hoa = (a, b, k) => { const h = Math.max(0, 1 - Math.abs(a - b) / k); return Math.min(a, b) - (h * h * k) / 4; };
const cach = (o, x, y) => (Math.hypot(x / o.a, (y - o.y) / o.b) - 1) * Math.min(o.a, o.b);
/** ds: [{ y, a (nửa ngang), b (nửa dọc) }...] từ trên xuống; k: độ nhớt; that: cổ thắt còn mấy phần. */
export const veGiot = (ds, k, that = 1) => {
  const duoi = ds.map(() => [0, 0]), co = [];
  ds.slice(1).forEach((q, i) => {
    const p = ds[i], f = (x, y) => hoa(cach(p, x, y), cach(q, x, y), k), m0 = p.y + p.b, m1 = q.y - q.b, ym = (m0 + m1) / 2;
    if (f(0, ym) < 0) { let n = 0; while (f(n, ym) < 0 && n < 9) n += 0.01; co[i] = [Math.max(0.3, that * Math.min(n, (p.a + q.a) / 2)), ym]; return; }
    let y = m0; while (f(0, y) < 0) y += 0.01; duoi[i][1] = y - m0; y = m1; while (f(0, y) < 0) y -= 0.01; duoi[i + 1][0] = m1 - y;
    const X = Math.max(0, (m1 - m0 - 0.7) / 2); duoi[i][1] = Math.min(duoi[i][1], X); duoi[i + 1][0] = Math.min(duoi[i + 1][0], X);
  });
  // Mỗi cụm dính liền: đi xuống bên phải, đi lên bên trái bằng chính các điểm ấy soi gương. Nút nào hai tay cầm cũng dài bằng nhau nên chỉ cần lệnh s.
  let ra = "";
  for (let i = 0; i < ds.length; i++) {
    const q = (v) => 0.5523 * (1 - 0.7 * Math.min(1, v / 0.9)), dau = ds[i], L = duoi[i][0], N = [[0, dau.y - dau.b - L, q(L) * dau.a]], bung = (o) => N.push([o.a, o.y, 0.5523 * o.b]);
    for (bung(dau); co[i]; i++) { N.push([...co[i], 99]); bung(ds[i + 1]); }
    const c = ds[i], M = duoi[i][1]; N.push([0, c.y + c.b + M, q(M) * c.a]);
    for (let j = 2; j < N.length - 2; j += 2) { const [o, v, e] = [N[j - 1], N[j], N[j + 1]], d = Math.min(v[1] - o[1], e[1] - v[1]); v[2] = Math.max(0.1, Math.min(0.5 * d, Math.max(0.3, d - 1.2))); o[2] = Math.min(o[2], 0.6 * (v[1] - o[1])); e[2] = Math.min(e[2], 0.6 * (e[1] - v[1])); }
    const z = N.length - 1, V = [...N.map(([x, y, h], j) => [x, y, j === 0 ? h : j === z ? -h : 0, j && j < z ? h : 0]), ...N.slice(0, -1).reverse().map(([x, y, h], j) => [-x, y, j === z - 1 ? h : 0, j === z - 1 ? 0 : -h])].map((v) => v.map((x) => +x.toFixed(1)));
    ra += `M${noi([12 + V[0][0], V[0][1]])}`;
    V.slice(1).forEach(([x, y, hx, hy], j) => { const [u, v, gx, gy] = V[j], d = [x - hx - u, y - hy - v, x - u, y - v]; ra += j ? `s${noi(d)}` : `c${noi([gx, gy, ...d])}`; });
    ra += "Z";
  }
  return ra;
};
/**
 * giot: { t, g, p: { ty, sx, sy }, o: { ty, sx, sy } } kênh của chấm trên, giữa, dưới và giọt lớn (o tính từ tâm 12, cỡ tính theo chấm); nhot, that: dãy mốc độ nhớt, độ thắt của cổ.
 * pha: [[khung hình, "tgp"], ...]: từ khung ấy cụm dính gồm những giọt nào, kể từ trên xuống; "" là mọi chấm rời nhau, vẽ bằng ba chấm thường. nhat: [từ, tới] khung chấm giữa nhạt dần về màu gốc. Mốc đếm bằng khung 60 Hz.
 */
export const thuyNgan = (dur, { giot, nhot, that, pha, nhat }) => {
  const F = Object.fromEntries(Object.entries(giot).map(([n, v]) => [n, Object.fromEntries(Object.entries(v).map(([k, m]) => [k, doc(k, k60(m), dur)]))])), K = doc("tx", k60(nhot), dur), C = doc("s", k60(that), dur), ke = (n, k, t, r) => (F[n][k] ? F[n][k](t) : r);
  const Z = nacTheo(dur, (t) => {
    const f = Math.round(t * 0.06), c = pha.filter(([x]) => x <= f).at(-1)?.[1];
    return c ? veGiot([...c].map((n) => ({ y: (NHA[n] ?? 12) + ke(n, "ty", t, 0), a: R * ke(n, "sx", t, 1), b: R * ke(n, "sy", t, 1) })), K(t), C(t)) : "";
  }, "v");
  const op = Z.parts.vy.op, kenh = (n) => ({ o: `12 ${NHA[n]}`, ...Object.fromEntries(Object.entries(giot[n]).map(([k, m]) => [k, k60(m)])) });
  const ds = (c) => ["g", "t", "p"].map((n) => mang(n, tron(NHA[n]), n === "g" ? c : 1)), nac = `<g data-lop="" fill="currentColor">${Z.nac.map((d, i) => `<path data-part="v${i}" d="${d}" ${AN}/>`).join("")}</g>`;
  const dam = `<g data-lop="">${mang("m", tron(12), 1, AN)}</g>`, ve = (c) => ds(c).join("") + dam + nac, [g, ...ngoai] = ds(2);
  delete Z.parts.vy;
  return {
    spec: spec(dur, { ...Z.parts, t: { ...kenh("t"), op }, p: { ...kenh("p"), op }, g: { ...kenh("g"), op }, m: { ...kenh("g"), op: k60(`8L 0, ${pha[0][0] - 1}S 1, ${pha[0][0]}L 1, ${pha[0][0] + 0.1}L 0, ${nhat[0] - 1}L 0, ${nhat[0]}L 1, ${nhat[1]}S 0`) } }, { tron: true }),
    ve: { outline: ve(2), "outline-duo": ve(1), fill: ve(2), "fill-duo": mo(0.4, g) + ngoai.join("") + dam + nac },
  };
};
const tron = (y) => `M10.3333 ${y}a1.6667 1.6667 0 1 1 3.3334 0a1.6667 1.6667 0 1 1-3.3334 0Z`;
export default {
  y: "Giọt thuỷ ngân: chấm trên nhấc lên rồi rơi tõm vào chấm giữa, chấm dưới bị hút giật lên theo, ba chấm nhập thành một giọt to bè bẹt ngang, giọt rùng mình vươn dài ra, cổ thắt dần rồi đứt phựt thành ba chấm văng về chỗ",
  ...thuyNgan(950, {
    giot: {
      t: { ty: "6S -1, 7L -1, 15F 6, 26L 5.2, 38S -.8, 40L -.8, 49S 0", sy: "7L 1, 13F 1.35, 16S 1, 26L 1.15, 33S 1.1, 38S 1.1, 42S .94, 49S 1", sx: "7L 1, 13F .86, 16S 1, 26L 1.15, 33S 1, 38S .95, 42S 1.05, 49S 1" },
      p: { ty: "6S .5, 9L .5, 17F -6, 26L -5.2, 38S .8, 40L .8, 49S 0", sy: "9L 1, 16F 1.35, 19S 1, 26L 1.15, 33S 1.1, 38S 1.1, 42S .94, 49S 1", sx: "9L 1, 16F .86, 19S 1, 26L 1.15, 33S 1, 38S .95, 42S 1.05, 49S 1" },
      g: { sx: "6S .88, 12S 1, 14L 1, 16O 1.3, 26L 1.35, 34S 1, 37S .95, 40S 1.15, 45S .95, 50S 1", sy: "6S 1.12, 12S 1, 14L 1, 16O 1.1, 26L 1.2, 34S 1.25, 37S 1.15, 40S .88, 45S 1.05, 50S 1" },
      o: { sx: "17L 1.7, 20O 2.35, 21L 2.35, 27S 1.35", sy: "17L 1.75, 20O 1.28, 21L 1.28, 27S 2.3" },
    },
    nhot: "1L 3.6, 24L 3.6, 29S 7.6, 36L 7.2, 39S 3", that: "29L 1, 36S .2", pha: [[14, "tgp"], [17, "o"], [27, "tgp"], [40, ""]], nhat: [40, 48],
  }),
};
