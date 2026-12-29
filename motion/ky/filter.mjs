import { spec, net as net0, mang as mang0, mo, AN } from "./_dung.mjs";
// Phễu là khung bốn khớp mỗi bên: miệng A, cổ B, đáy vòi C. Mỗi cạnh là một nét cứng nối hai khớp, nên khớp đi đâu nét vẫn dày đều và liền nhau.
const cong = (x1, y1, x2, y2) => (x) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) lo = m; else hi = m; } return 3 * (1 - lo) ** 2 * lo * y1 + 3 * (1 - lo) * lo * lo * y2 + lo ** 3; };
const E = { O: cong(0.23, 1, 0.32, 1), G: cong(0.45, 0, 0.2, 1), S: cong(0.37, 0, 0.63, 1) }, DUR = 880;
const doc = (s) => { const m = [[0, 0, "S"], ...s.split(",").map((x) => { const q = /^\s*(\d+)(\w) (-?[\d.]+)/.exec(x); return [+q[1], +q[3], q[2]]; })]; return (t) => { const i = m.findIndex((x, j) => j && t <= x[0]); if (i < 0) return m.at(-1)[1]; const [a, u] = m[i - 1], [b, v, e] = m[i]; return u + (v - u) * E[e]((t - a) / (b - a)); }; };
// Độ nở ra ngoài (x) và xuống dưới (y) của từng khớp. Một chỗ phình đi từ miệng, qua cổ, ra đáy vòi.
const AX = doc("130O -.8, 280O 1.6, 340S 1.6, 510S -.35, 660S .1, 760S 0"), AY = doc("130O -.5, 280O .9, 330S .9, 470S -.2, 640S 0");
const BX = doc("130O 0, 260S -.2, 400S .8, 540S -.15, 700S 0"), BY = doc("260S 0, 400S .6, 560S -.2, 720S 0");
const CX = doc("400S -.1, 520S .6, 670S -.1, 800S 0"), CY = doc("400S 0, 520S .45, 670S -.1, 800S 0");
const so = (n) => +n.toFixed(3), khung = Array.from({ length: 106 }, (_, i) => (DUR * i) / 105), ghi = (f) => khung.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
// Outline và Fill khác nhau chút ít ở cổ và vòi, nên mỗi bên một bộ khớp.
const KHOP = { n: { A: [2.75, 2.75], B: [7.5, 9], C: [7.5, 16.25], Cp: [10.5, 14.75] }, f: { A: [2.75, 2.75], B: [7.75, 9.35], C: [7.75, 16.25], Cp: [10.25, 14.875] } };
// Bộ khung ghép chỉ hiện lúc chạy (chồng nét làm mép đậm hơn một chút), lúc nghỉ là đúng hình gốc.
const net = (p, d, c) => net0(p, d, c, AN), mang = (p, d, c) => mang0(p, d, c, AN), HIEN = `5L 0, 6L 1, ${DUR - 8}L 1, ${DUR - 7}L 0`;
const NGHI = { op: `0L 1, 5L 1, 6L 0, ${DUR - 8}L 0, ${DUR - 7}L 1` };
const PHEU = "M10.5 14.75L7.5 16.25V9L2.75 2.75H15.25L10.5 9V14.75Z", KHOI = "M2.75 2C2.465 2 2.205 2.161 2.079 2.416C1.952 2.671 1.981 2.976 2.153 3.203L7.001 9.602V16.25C7.001 16.515 7.141 16.761 7.369 16.896C7.487 16.966 7.619 17 7.751 17C7.876 17 8 16.969 8.112 16.907L10.612 15.532C10.852 15.4 11.001 15.148 11.001 14.875V9.602L15.848 3.203C16.02 2.976 16.049 2.671 15.922 2.416C15.796 2.161 15.535 2 15.251 2Z";
const bp = { nghi: { o: "9 9", ...NGHI } }, ve = {};
for (const [k, { A, B, C, Cp }] of Object.entries(KHOP)) {
  const ben = (p, h) => ({ // h: -1 bên trái, 1 bên phải
    A: (t) => [(h < 0 ? A[0] : 18 - A[0]) + h * AX(t), A[1] + AY(t)],
    B: (t) => [(h < 0 ? B[0] : 18 - B[0]) + h * BX(t), B[1] + BY(t)],
    C: (t) => [(h < 0 ? C[0] : Cp[0]) + h * CX(t), (h < 0 ? C[1] : Cp[1]) + CY(t)],
  })[p];
  // Nét gắn ở khớp P, luôn hướng về khớp Q.
  const canh = (P, Q) => {
    const g = (t) => { const p = P(t), q = Q(t); return Math.atan2(q[1] - p[1], q[0] - p[0]); }, g0 = g(0), p0 = P(0);
    return { op: HIEN, o: p0.map(so).join(" "), tx: ghi((t) => P(t)[0] - p0[0]), ty: ghi((t) => P(t)[1] - p0[1]), r: ghi((t) => ((g(t) - g0) * 180) / Math.PI) };
  };
  const net2 = [], day = [];
  for (const h of [-1, 1]) {
    const [a, b, c] = ["A", "B", "C"].map((p) => ben(p, h)), id = k + (h < 0 ? "t" : "p"), [a2, c2] = ["A", "C"].map((p) => ben(p, -h)), s = (p) => p.map(so).join(" ");
    const nua = (P, Q, l) => { const p = P(0), q = Q(0), d = Math.hypot(q[0] - p[0], q[1] - p[1]); return `M${s(p)}L${s(p.map((v, i) => v + ((q[i] - v) * l) / d))}`; };
    const noi = (p, q, P, Q, m) => { const l = 0.58 * Math.hypot(Q(0)[0] - P(0)[0], Q(0)[1] - P(0)[1]); return net(p, nua(P, Q, l), m) + net(q, nua(Q, P, l), m); };
    // Mỗi cạnh là hai nét gắn ở hai đầu, chồng nhau một ít ở giữa: phễu nở thì chúng tách ra, nét không bị kéo dày.
    bp[id + "m"] = canh(a, a2); bp[id + "v"] = canh(a, b); bp[id + "o"] = canh(b, c); bp[id + "w"] = canh(b, a); bp[id + "q"] = canh(c, b); bp[id + "d"] = canh(c, c2);
    net2.push((m) => net(id + "m", nua(a, a2, 8), m) + noi(id + "v", id + "w", a, b, m) + noi(id + "o", id + "q", b, c, m) + net(id + "d", nua(c, c2, 2.5), m));
    // Phần ruột dính vào thành phễu, mép giấu dưới nét.
    const x = (v) => (h < 0 ? v : 18 - v);
    day.push((m) => mang(id + "v", `M${s(a(0))}L${s(b(0))}L${x(10.2)} ${B[1]}L${x(10.2)} 4L${x(5)} 3.6Z`, m) + mang(id + "o", `M${s(b(0))}L${s(c(0))}L${x(10.2)} ${c(0)[1] - (h < 0 ? 1 : -.4)}L${x(10.2)} ${B[1] - 2.2}Z`, m));
  }
  bp[k + "r"] = { op: HIEN, o: "9 9", ty: ghi(AY), sx: ghi((t) => 1 + AX(t) / 6.25) };
  ve[k] = { net: (m) => net2.map((f) => f(m)).join(""), day: (m) => mang(k + "r", "M2.75 2.75H15.25L12.3 6.6H5.7Z", m) + day.map((f) => f(m)).join("") };
}
export default {
  y: "Phễu chụm miệng lấy đà rồi há rộng hứng đồ rót vào, chỗ phình dồn xuống cổ, chạy dọc vòi và lọt ra ở đáy, phễu thon lại rồi đứng yên",
  spec: spec(DUR, { root: { o: "9 9", ty: "130O -.25, 280O .15, 400G .3, 520G -.75, 670G .15, 800G 0" }, ...bp }, { tron: true }),
  ve: {
    outline: net0("nghi", PHEU) + ve.n.net(1),
    "outline-duo": mo(0.3, mang0("nghi", PHEU, 2), ve.n.day(2)) + net0("nghi", PHEU) + ve.n.net(1),
    fill: mang0("nghi", KHOI) + ve.f.day(1) + ve.f.net(1),
    "fill-duo": mo(0.4, mang0("nghi", KHOI, 2), ve.f.day(2), ve.f.net(2)),
  },
};
