import { net, mang, AN, spec } from "./_dung.mjs";
import { ghi } from "../ky-td/_td.mjs";
import { VONG, VAI, VAIT, VAID, DAUD } from "./user-short-hair-2.mjs";
const so = (n) => +n.toFixed(4), RAD = Math.PI / 180;
const CAM = "M17 8.6667C17 11.428 14.7613 13.6667 12 13.6667C9.2387 13.6667 7 11.428 7 8.6667", TRAN = "M17 8.6667V7.6667C17 6.1933 15.8067 5 14.3333 5H9.6667C8.1933 5 7 6.1933 7 7.6667V8.6667";
const NGHI = "M6.0785 6.0007C6.558 2.9781 9.176 .6673 12.3333 .6673H16.3333C16.8856 .6673 17.3333 1.1151 17.3333 1.6673C17.3333 4.061 15.3936 6.0007 13 6.0007Z", NGHIN = "M6 8C6 7.6 6 7.3 6 7C6 3.508 8.8413 .6667 12.3333 .6667H16.3333C16.8853 .6667 17.3333 1.1147 17.3333 1.6667C17.3333 4.0613 15.3947 6 13 6H8Z";
// Chỏm tóc lúc động là các lát mỏng dọc theo chiều dài, lát sau xoay thêm so với lát trước nên cả chỏm uốn cong như lá cỏ. Gốc uốn nằm ở X[0], trục uốn cao Y.
const X = [9.4, 10.5, 11.6, 12.7, 13.8, 14.9, 16], Y = 4.2, N = X.length, QUAT = 24;
const tren = (x) => (x >= 12.3333 ? 0.6673 : 7 - 6.3333 * Math.sqrt(1 - ((12.3333 - x) / 6.3333) ** 2)), duoi = (x) => (x <= 13 ? 6.0007 : 1.6673 + Math.sqrt(Math.max(0, 4.3333 ** 2 - (x - 13) ** 2)));
const duong = (a, b, f) => Array.from({ length: 9 }, (_, i) => { const x = a + ((b - a) * i) / 8; return [x, f(x)]; });
// Mỗi khớp có điểm T ở mép trên, B ở mép dưới, đều nằm trên đường vuông góc với mép tóc kẻ từ khớp. Mép trái của lát nở thành hai hình quạt quanh khớp, tiếp tuyến với mép tóc: uốn chiều nào thì quạt lấp khe chiều đó, mép luôn trơn.
const gan = (x, cx, cy, r) => { const l = Math.hypot(x - cx, Y - cy); return [cx + ((x - cx) * r) / l, cy + ((Y - cy) * r) / l]; };
const T = X.map((x) => (x < 12.3333 ? gan(x, 12.3333, 7, 6.3333) : [x, 0.6673])), B = X.map((x) => (x > 13 ? gan(x, 13, 1.6673, 4.3333) : [x, 6.0007]));
const quat = (x, [px, py], chieu) => Array.from({ length: 7 }, (_, i) => { const a = (chieu * QUAT * i * RAD) / 6, u = px - x, v = py - Y; return [x + u * Math.cos(a) - v * Math.sin(a), Y + u * Math.sin(a) + v * Math.cos(a)]; });
const lat = (i) => {
  const a = X[i], tr = quat(a, T[i], -1).reverse(), du = quat(a, B[i], 1), noi = (P) => P.map((p) => p.map(so).join(" ")).join("L");
  const phai = i < N - 1 ? `${noi([...tr, ...duong(T[i][0], T[i + 1][0], tren), X.slice(i + 1, i + 2).map((x) => [x, Y])[0]])}L${noi(duong(B[i + 1][0], B[i][0], duoi))}` : `${noi(tr)}L16.3333 .6673C16.8856 .6673 17.3333 1.1151 17.3333 1.6673L${noi(duong(17.3333, B[i][0], duoi))}`;
  return `M${phai}L${noi(du)}L${so(a - 1.5)} ${Y}Z`;
};
const LAT = X.map((_, i) => lat(i));
const MEP = `L${duong(6.0785, T[0][0], tren).map((p) => p.map(so).join(" ")).join("L")}L${X[0]} ${Y}V6.0007`, GOC = `M6.0785 6.0007${MEP}Z`, GOCN = `M6 8V7${MEP}H8Z`;
/** Chỏm tóc uốn: cong(t) là góc ở ngọn (độ, âm là vểnh lên) tại thời điểm t; ngọn trễ sau gốc tre ms. */
export const chom = (dur, cong, { tre = 45, t1 = 9, t2 = dur - 11 } = {}) => {
  const op = `0L 0, ${t1}L 0, ${t1 + 1}L 1, ${t2}L 1, ${t2 + 1}L 0`;
  const goc = (t, i) => cong(Math.max(0, t - (tre * i) / N)) * ((i + 1) / N) ** 1.15;
  const dat = (t, i) => { let x = X[0], y = Y; for (let j = 1; j <= i; j++) { const a = goc(t, j - 1) * RAD, d = X[j] - X[j - 1]; x += d * Math.cos(a); y += d * Math.sin(a); } return [x - X[i], y - Y]; };
  return {
    yen: { o: "12 6", up: "dau", op: `0L 1, ${t1}L 1, ${t1 + 1}L 0, ${t2}L 0, ${t2 + 1}L 1` }, goc: { o: "12 6", up: "dau", op },
    ...Object.fromEntries(X.map((x, i) => [`l${i}`, { o: `${x} ${Y}`, up: "dau", r: ghi((t) => goc(t, i), dur), tx: ghi((t) => dat(t, i)[0], dur), ty: ghi((t) => dat(t, i)[1], dur), op }])),
  };
};
const toc = (d) => mang("yen", d) + mang("goc", d === NGHI ? GOC : GOCN, 1, AN) + LAT.map((l, i) => mang(`l${i}`, l, 1, AN)).join("");
/** Nối các mốc [ms, góc] bằng đường hình sin. */
export const moc = (M) => (t) => { const i = M.findIndex((m) => t <= m[0]); if (i < 0) return M.at(-1)[1]; if (!i) return M[0][1]; const [a, u] = M[i - 1], [b, v] = M[i]; return u + ((v - u) * (1 - Math.cos((Math.PI * (t - a)) / (b - a)))) / 2; };
export default {
  y: "Chỏm tóc vểnh bị vít cong xuống che trán, vừa buông ra thì quất ngược lên rồi rung bần bật như cây thước bị búng, đầu lắc theo từng nhịp, rung nhỏ dần rồi yên",
  spec: spec(920, {
    dau: { o: "12 14.6667", r: "190G 4, 225L 4, 345G 6, 465G 1, 570G 3, 690G -1, 820G 0", ty: "190G .4, 225L .4, 345G 1.7, 465G 1.2, 570G .7, 700G 0" },
    ...chom(920, moc([[0, 0], [185, 42], [225, 42], [355, -48], [465, 27], [565, -17], [655, 9], [740, -4], [815, 0]])),
    vai: { o: "12 22.3333", ty: "225L 0, 345G .7, 465G .5, 570G .2, 700G 0", sy: "190G .94, 225L .94, 345G .87, 465G .9, 570G .93, 700G 1" },
  }, { tron: true }),
  ve: {
    outline: net("dau", CAM) + net("dau", TRAN) + toc(NGHIN) + net("vai", VAI, 2),
    "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + net("dau", CAM) + net("dau", TRAN) + toc(NGHIN) + net("vai", VAI),
    fill: net("dau", CAM) + net("dau", TRAN) + toc(NGHIN) + mang("vai", VAIT, 2),
    "fill-duo": mang("vai", VAID, 2, 'opacity=".4"') + mang("dau", DAUD, 2, 'opacity=".4"') + toc(NGHI),
  },
};
