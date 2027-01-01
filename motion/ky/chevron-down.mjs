import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
// Gốc của cả họ chevron. Dấu góc là hai lá mềm chung một khớp ở đỉnh; lúc nghỉ là path gốc, lúc động là các đốt nét dày 2, đầu tròn.
//   hình   { d: [x, y] đỉnh, h: hướng chỉ (độ: 0 phải, 90 xuống, 180 trái, 270 lên), L: dài một cánh, m: nửa góc mở (45), n: số đốt mỗi cánh (1 thẳng, 3 khi uốn dưới 15 độ, 5 khi uốn từ 15 độ vì 3 đốt lộ khúc gãy), them: đoạn dài thêm tối đa }
//   nhịp   mỗi mục là dãy mốc "150S -3, ..." hoặc hàm (ms) => số:
//          tien (tới trước theo hướng chỉ), x, y (dời theo khung), m (mở thêm mỗi cánh, độ, âm là khép), c (uốn từ gốc tới ngọn, độ, dương là ngọn oằn ra), l (dài thêm)
//          riêng từng cánh: ma mb, ca cb, la lb. Cánh a: xuống = phải, lên = trái, phải = trên, trái = dưới. ma dương và mb âm bằng nhau = cả dấu xoay quanh đỉnh theo chiều kim đồng hồ.
//   dùng   spec(dur, { ...nhipGoc("g", HINH, NHỊP, dur) }, { tron: true }) và ve: veGoc([{ ten: "g", hinh: HINH, to: path Fill, duo: path Fill Duo, c: 2 nếu là lớp màu 2 }]). Nửa góc mở lúc động giữ 25 tới 75 độ, quá 80 là thành vạch.
const RAD = Math.PI / 180, so = (v) => +v.toFixed(3);
/** Ghi hàm thành dãy mốc thẳng rồi bỏ mốc thừa (lệch dưới e), dữ liệu nhỏ hơn ghi() ba lần. */
export const ghiGon = (f, dur, e = 0.03) => {
  const n = Math.round(dur / 8.25), P = Array.from({ length: n + 1 }, (_, i) => [(dur * i) / n, f((dur * i) / n)]);
  const loc = (a, b) => { let w = e, k = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs(P[a][1] + ((P[b][1] - P[a][1]) * (i - a)) / (b - a) - P[i][1]); if (d > w) { w = d; k = i; } } return k < 0 ? [] : [...loc(a, k), k, ...loc(k, b)]; };
  return [0, ...loc(0, n), n].map((i) => `${so(P[i][0])}L ${so(P[i][1])}`).join(", ");
};
const nhan = (s, k) => s.split(",").map((x) => x.replace(/(-?[\d.]+)\s*$/, (v) => so(+v * k))).join(",");
const dot = ({ d: [x, y], h, L, m = 45, n = 1 }, dau, i) => { const g = (h + 180 + dau * m) * RAD, a = (L * i) / n; return [so(x + a * Math.cos(g)), so(y + a * Math.sin(g))]; };
const CANH = [["a", 1], ["b", -1]];
/** Nét gốc của dấu, từ ngọn cánh b qua đỉnh tới ngọn cánh a. */
export const netGoc = (hinh) => { const n = hinh.n ?? 1; return `M${dot(hinh, -1, n).join(" ")}L${hinh.d.join(" ")}L${dot(hinh, 1, n).join(" ")}`; };
/** Các bộ phận của một dấu góc trong spec: `<ten>` là hình nghỉ, `<ten>a0`, `<ten>b0`... là các đốt. */
export const nhipGoc = (ten, hinh, nhip, dur) => {
  const { h, L, n = 1, them = 0 } = hinh, doi = (v) => `0L ${1 - v}, 1L ${1 - v}, 2L ${v}, ${dur - 3}L ${v}, ${dur - 2}L ${1 - v}`, ra = { [ten]: { o: "12 12", op: doi(0) } }, C = Math.cos(h * RAD), S = Math.sin(h * RAD);
  const f = (v, k = "tx") => (v == null ? () => 0 : typeof v === "string" ? doc(k, v, dur) : v), tien = f(nhip.tien), X = f(nhip.x), Y = f(nhip.y);
  const thang = n === 1 && Object.values(nhip).every((v) => typeof v === "string");
  for (const [k, dau] of CANH) {
    const mo_ = nhip["m" + k] ?? nhip.m, dai = nhip["l" + k] ?? nhip.l, M = f(mo_), U = f(nhip["c" + k] ?? nhip.c), D = f(dai);
    for (let i = 0; i < n; i++) {
      const p = dot(hinh, dau, i), b = { o: p.join(" "), op: doi(1) };
      if (thang) {
        if (nhip.tien && Math.abs(C) > 1e-6) b.tx = nhan(nhip.tien, C);
        if (nhip.tien && Math.abs(S) > 1e-6) b.ty = nhan(nhip.tien, S);
        if (nhip.x) b.tx2 = nhip.x;
        if (nhip.y) b.ty2 = nhip.y;
        if (mo_) b.r = nhan(mo_, dau);
      } else {
        const goc = (t, j) => M(t) + (n > 1 ? (U(t) * j) / (n - 1) : 0);
        const vt = (t, q) => { let v = q ? tien(t) * S + Y(t) : tien(t) * C + X(t); for (let j = 0; j < i; j++) { const g = (h + 180 + dau * ((hinh.m ?? 45) + goc(t, j))) * RAD, g0 = (h + 180 + dau * (hinh.m ?? 45)) * RAD; v += (L / n) * (q ? Math.sin(g) - Math.sin(g0) : Math.cos(g) - Math.cos(g0)); } return v; };
        b.tx = ghiGon((t) => vt(t, 0), dur); b.ty = ghiGon((t) => vt(t, 1), dur); b.r = ghiGon((t) => dau * goc(t, i), dur, 0.35);
      }
      if (them && i === n - 1) b.d = ghiGon((t) => (1 - (L / n + D(t)) / (L / n + them)) / 1.01, dur, 0.001);
      ra[`${ten}${k}${i}`] = b;
    }
  }
  return ra;
};
const cacDot = (ten, hinh, c) => CANH.map(([k, dau]) => Array.from({ length: hinh.n ?? 1 }, (_, i) => {
  const n = hinh.n ?? 1, [x, y] = dot(hinh, dau, i), [u, v] = dot(hinh, dau, i + 1 + (i === n - 1 ? ((hinh.them ?? 0) * n) / hinh.L : 0));
  return net(`${ten}${k}${i}`, `M${x} ${y}L${u} ${v}`, c, AN);
}).join("")).join("");
/** Bốn style của một hay nhiều dấu góc. c: 2 là lớp màu 2 (Outline, Fill) và mờ 0,4 ở Fill Duo, như chevron-expand-*. */
export const veGoc = (ds) => {
  const moi = (f) => ds.map(f).join("");
  return {
    outline: moi(({ ten, hinh, c = 1 }) => net(ten, netGoc(hinh), c) + cacDot(ten, hinh, c)),
    "outline-duo": moi(({ ten, hinh }) => net(ten, netGoc(hinh)) + cacDot(ten, hinh, 1)),
    fill: moi(({ ten, hinh, to, c = 1 }) => mang(ten, to, c) + cacDot(ten, hinh, c)),
    "fill-duo": moi(({ ten, hinh, to, duo = to, c = 1 }) => (c === 2 ? mo(0.4, mang(ten, duo, 2) + cacDot(ten, hinh, 2)) : mang(ten, duo) + cacDot(ten, hinh, 1))),
  };
};
export const HINH = { d: [12, 17], h: 90, L: 11.785, n: 3 };
const DUR = 820;
// Rơi thì cánh khép vì gió hất lên, chạm đáy thì đà quạt cánh ra; ngọn cánh luôn trễ sau gốc.
export default {
  y: "Như chim đậu: nhấc lên khép cánh, thả rơi thẳng xuống, vừa khựng thì hai cánh quạt rộng ra hãm lại, ngọn oằn theo, rồi thu cánh về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "160S -3.2, 330F 3.6, 420L 3.6, 600G -.35, 760G 0",
    m: "160S -9, 305S -17, 440O 19, 610G -5, 770G 0",
    c: "160S 7, 305S -10, 370S -14, 480S 9, 650G -3, 790G 0",
  }, DUR), { tron: true }),
  ve: veGoc([{ ten: "g", hinh: HINH, to: "M12 18c-.256 0-.512-.0973-.7067-.2933L2.96 9.3733c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l7.6267 7.6267 7.6267-7.6267c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-8.3333 8.3333c-.1947.1947-.4507.2933-.7067.2933Z" }]),
};
