import goc, { H } from "../ky/dollar-value-up.mjs";
import { giaTien } from "../ky/dollar-value-down.mjs";
import { net, AN } from "../ky/_dung.mjs";
import { spec, doc, ghi } from "./_td.mjs";
const DUR = 1040, RAD = Math.PI / 180;
const M = {
  y0: "200S -1.2, 305S -4, 450S -.6, 620S .4, 820G 0",
  y1: "200S 2.6, 235L 2.6, 375S -1, 500S 0, 625L 0, 690O 1.9, 880G 0",
  y2: "200S 2.2, 275L 2.2, 440S -1, 540S 0, 625L 0, 695O 2, 890G 0",
  y3: "210S 2.4, 320L 2.4, 495O -4.2, 575L -4, 790S .5, 950G 0", x3: "270L 0, 380S 2, 575L 2.2, 790S 0",
  nga: "320L 0, 405S 7, 530S -7, 790S 2, 950G 0",
  lan: "250L 0, 370S -1.2, 600L -1.2, 800S 0", nay: "345L 0, 485O 3.15, 520L 3.15, 640F 0", xoay: "200S 8, 270L 8, 500O -26, 545L -26, 660S 7, 860G 0",
};
const K = giaTien(DUR, H, M);
// Viền khép đáy lúc đồng tiền bay khỏi đường: nửa viền trái mọc qua đáy rồi lên tiếp phía mũi tên (đoạn v3), khe với đường chỉ cần 0,8; gần đáp thì rút về khe như lúc nghỉ.
const A = 85, KHE = 2.8, so = (n) => +n.toFixed(4), tren = (a) => [12 + 8 * Math.sin(a * RAD), 10.3333 - 8 * Math.cos(a * RAD)];
const kenh = (b, k) => (b[k] ? doc("tx", b[k], DUR) : () => 0), goc4 = [0, 1, 2, 3].map((i) => ["x", "y"].map((k) => (M[k + i] ? doc("tx", M[k + i], DUR) : () => 0)));
const [cx, cy, v1, mx, my, mr, nay] = [[K.nen, "tx"], [K.nen, "ty"], [K.v1, "d"], [K.mui, "tx"], [K.mui, "ty"], [K.mui, "r"], [M, "nay"]].map(([b, k]) => kenh(b, k));
const toiDoan = (p, a, b) => { const u = b[0] - a[0], w = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * u + (p[1] - a[1]) * w) / (u * u + w * w))); return Math.hypot(p[0] - a[0] - u * k, p[1] - a[1] - w * k); };
// Độ dài nửa viền trái tính từ đỉnh, độ (quá 180 là phần của v3).
const tho = Array.from({ length: DUR + 1 }, (_, t) => {
  const a0 = 180 * (1 - 1.01 * v1(t)), bay = Math.min(1, nay(t) / 1.5);
  if (bay < 0.02) return a0;
  const G = H.goc.map(([x, y], i) => [x + goc4[i][0](t), y + goc4[i][1](t)]), [x3, y3] = H.goc[3], c = Math.cos(mr(t) * RAD), s = Math.sin(mr(t) * RAD), N = [x3 + mx(t), y3 + my(t)];
  const C = H.canh.map(([x, y]) => [N[0] + (x - x3) * c - (y - y3) * s, N[1] + (x - x3) * s + (y - y3) * c]), doan = [[G[0], G[1]], [G[1], G[2]], [G[2], G[3]], [C[0], N], [C[1], N]];
  let a = a0; while (a < 180 + A) { const [x, y] = tren(-a), p = [x + cx(t), y + cy(t)]; if (Math.min(...doan.map(([u, v]) => toiDoan(p, u, v))) < H.khe[0] + (KHE - H.khe[0]) * bay) break; a += 0.5; }
  return Math.min(a, 180 + A);
});
const DAI = tho.map((_, t) => tho.reduce((m, v, i) => Math.min(m, v + Math.abs(i - t) * 1.3), 999)), tu = DAI.findIndex((v) => v > 180.5), den = DUR - [...DAI].reverse().findIndex((v) => v > 180.5); // mọc, rút không quá 1,3 độ mỗi ms
const E = (t) => DAI[Math.round(t)];
K.v1.d = ghi((t) => (1 - Math.min(180, E(t)) / 180) / 1.01, DUR);
const v3 = { o: "12 10.3333", tx: K.nen.tx, ty: K.nen.ty, d: ghi((t) => (1 - Math.max(0, E(t) - 180) / A) / 1.01, DUR), op: `0L 0, ${tu}L 0, ${tu + 1}L 1, ${den}L 1, ${den + 1}L 0` };
const day = net("v3", `M${tren(180).map(so).join(" ")}` + Array.from({ length: 17 }, (_, i) => `A8 8 0 0 0 ${tren(175 - 5 * i).map(so).join(" ")}`).join(""), 1, AN);
export default {
  y: "Đồng tiền đè đường giá trĩu xuống, rồi một con sóng dâng từ đuôi chạy dọc đường về phía mũi, tung đồng tiền bay bổng khỏi đường ra ngoài khung, sóng tới cuối thì mũi tên quất vọt cao, đồng tiền rơi phịch xuống làm đường trĩu lại một cái rồi yên",
  spec: spec(DUR, { ...K, v3 }, { tron: true }),
  ve: { ...goc.ve, outline: goc.ve.outline + day, "outline-duo": goc.ve["outline-duo"] + day, fill: goc.ve.fill + day },
};
