import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, netDen, tai } from "./file.mjs";
const GIAY = "M17.6667 2.3333H6.3333C4.8606 2.3333 3.6667 3.5272 3.6667 5V19C3.6667 20.4728 4.8606 21.6667 6.3333 21.6667H17.6667C19.1395 21.6667 20.3333 20.4728 20.3333 19V5C20.3333 3.5272 19.1395 2.3333 17.6667 2.3333Z";
const DAC = "M17.6667 1.3333H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667V19c0 2.0227 1.644 3.6667 3.6667 3.6667H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V5c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const DONG = [["c1", 7, 8.6667], ["c2", 11, 8.6667], ["c3", 15, 4.3333]];
// Tờ đang lật ghép từ nét: gáy đứng yên, hai góc bo và mép ngoài chỉ dời, cạnh trên dưới là tiếp tuyến chung của hai góc bo (quay quanh tâm góc, dài ngắn dọc thân).
// Không nét nào bị co ngang nên độ dày giữ nguyên. Mỗi góc bo có một khúc 30 độ (ul, ur, dl, dr) quay theo cạnh nên chỗ nối luôn trơn, không gờ không khuyết.
const TRAI = "M5 2.6906A2.6667 2.6667 0 0 0 3.6667 5V19A2.6667 2.6667 0 0 0 5 21.3094", PHAI = "M17.6667 2.3333C19.1395 2.3333 20.3333 3.5272 20.3333 5V19C20.3333 20.4728 19.1395 21.6667 17.6667 21.6667";
const GT = "M17.6667 2.3333A2.6667 2.6667 0 0 1 20.3333 5", GD = "M20.3333 19A2.6667 2.6667 0 0 1 17.6667 21.6667";
const RONG = 16.6667, NGANG = 11.3333, DO = 180 / Math.PI;
/** tu, den_: khoảng tờ lật hiện ra (phải bật tắt lúc S = 1), ngoài khoảng đó là nét gốc; "...k" là bản sao trong mặt nạ, bật sau và tắt trước tờ lật 4 ms để không hở. S: bề ngang tờ giấy (1 nằm phẳng, 0 dựng đứng); tren, duoi: mép ngoài vươn về phía mắt nhìn thì nhô lên trên, xuống dưới bao nhiêu. */
export const lat = (dur, S, tren, duoi, [tu, den_], [mo_, khep], them = []) => {
  const T = track("s", S, dur), f = (t) => { const s = tai(T, t), h = Math.sqrt(Math.max(0, 1 - s * s)); return { s, dx: -RONG * (1 - s), a: -tren * h, b: duoi * h }; };
  const HIEN = `0L 0, ${tu}L 0, ${tu + 1}L 1, ${den_}L 1, ${den_ + 1}L 0`, k = (o, g, op = HIEN) => ({ ...khung(dur, o, undefined, (t) => g(f(t)), them), op });
  // Viền trang dưới chỉ hiện khi mép tờ lật đã cách nó 3 đơn vị: hai nét không dính nhau thành vệt dày. S phải nhảy giữa 1 và 0.82 đúng 1 ms từ mo_ và từ khep.
  const HO = `0L 0, ${mo_}L 0, ${mo_ + 1}L 1, ${khep}L 1, ${khep + 1}L 0`;
  const canh = (y, d) => [`6.3333 ${y}`, (p) => { const x = NGANG + p.dx; return { r: Math.atan2(p[d], x) * DO, sx: Math.hypot(x, p[d]) / NGANG }; }];
  const goc = (x, y, d, di = 0) => [`${x} ${y}`, (p) => ({ tx: di * p.dx, ty: di * p[d], r: Math.atan2(p[d], NGANG + p.dx) * DO })];
  // Mảng tô xiên theo cạnh trên hay dưới: ma trận (a b 0 1).
  const manh = (y, d) => [`6.3333 ${y}`, (p) => { const a = (NGANG + p.dx) / NGANG, b = p[d] / NGANG, w = Math.hypot(a, b); return { r: Math.atan2(b, a) * DO, k: Math.atan(b / a) * DO, sx: w, sy: a / w }; }];
  const TO = { dd: ["12 12", () => ({ tx: 0 })], gt: ["12 12", (p) => ({ tx: p.dx, ty: p.a })], gd: ["12 12", (p) => ({ tx: p.dx, ty: p.b })], mep: ["20.3333 5", (p) => ({ tx: p.dx, ty: p.a, sy: (14 + p.b - p.a) / 14 })], ct: canh(5, "a"), cd: canh(19, "b"), mt: manh(5, "a"), md: manh(19, "b"), ul: goc(6.3333, 5, "a"), dl: goc(6.3333, 19, "b"), ur: goc(17.6667, 5, "a", 1), dr: goc(17.6667, 19, "b", 1) };
  // Trang nằm dưới: cạnh trên và dưới chỉ lộ từ mép tờ đang lật ra ngoài.
  const lo = k("17.6667 12", (p) => ({ d: 1 - Math.min(NGANG, Math.max(0, -p.dx - 2.6667)) / NGANG }), HO);
  return {
    yen: { o: "12 12", op: `0L 1, ${tu}L 1, ${tu + 1}L 0, ${den_}L 0, ${den_ + 1}L 1` }, lo, phai: { o: "12 12", op: HO },
    ...Object.fromEntries(Object.entries(TO).flatMap(([n, [o, g]]) => [[n, k(o, g)], [n + "k", k(o, g, `0L 0, ${tu + 4}L 0, ${tu + 5}L 1, ${den_ - 5}L 1, ${den_ - 4}L 0`)]])),
    ...Object.fromEntries(DONG.map(([n, y]) => [n, khung(dur, `7.6667 ${y}`, undefined, (t) => { const p = f(t), v = p.a + ((p.b - p.a) * (y - 2.3333)) / 19.3333, g = Math.atan2(v, RONG * p.s); return { tx: 2.4 * (p.s - 1), ty: v * 0.24, r: g * DO, d: Math.min(0.7, 1.4 * (1 - p.s)) }; }, them)])),
  };
};
const net4 = (f) => f("dd", TRAI) + f("ct", "M6.3333 2.3333H17.6667") + f("cd", "M6.3333 21.6667H17.6667") + f("ul", "M5 2.6906A2.6667 2.6667 0 0 1 6.3333 2.3333") + f("dl", "M5 21.3094A2.6667 2.6667 0 0 0 6.3333 21.6667") + f("ur", "M17.6667 2.3333A2.6667 2.6667 0 0 1 19 2.6906") + f("dr", "M17.6667 21.6667A2.6667 2.6667 0 0 0 19 21.3094");
const netM = (f) => f("gt", GT) + f("mep", "M20.3333 5V19") + f("gd", GD);
const to = (f) => f("dd", "M7 2.3333H6.3333C4.8606 2.3333 3.6667 3.5272 3.6667 5V19C3.6667 20.4728 4.8606 21.6667 6.3333 21.6667H7Z") + f("ct", "M6.3333 2.3333H17.6667V6H6.3333Z") + f("cd", "M6.3333 21.6667H17.6667V18H6.3333Z") + f("mt", "M5.8 4.5H18.2V16H5.8Z") + f("md", "M5.8 19.5H18.2V8H5.8Z") + f("gt", "M17.6667 2.3333A2.6667 2.6667 0 0 1 20.3333 5V15H16.5V2.6Z") + f("gd", "M17.6667 21.6667A2.6667 2.6667 0 0 0 20.3333 19V9H16.5V21.4Z");
const chu = (f) => DONG.map(([n, y, dai]) => f(n, `M7.6667 ${y}h${dai}`)).join("");
const vien = (c) => net("yen", GIAY, c) + net("phai", PHAI, c, AN) + net("lo", "M17.6667 2.3333H6.3333", c, AN) + net("lo", "M17.6667 21.6667H6.3333", c, AN) + net4((n, d) => net(n, d, c, AN)) + netM((n, d) => net(n, d, c, AN));
// Bản tô: trang dưới chừa một khe đi theo mép tờ đang lật.
const CHE = to((n, d) => den(n + "k", d, AN)) + net4((n, d) => netDen(n + "k", d, 2, AN)) + netM((n, d) => netDen(n + "k", d, 4.8, AN));
const tam = (c) => khoet(chu((n, d) => netDen(n, d)) + CHE, mang("than", DAC, c), "d") + (c === 1 ? khoet(chu((n, d) => netDen(n, d)), "@", "t") : "@").replace("@", to((n, d) => mang(n, d, c, AN)) + net4((n, d) => net(n, d, c, AN)) + netM((n, d) => net(n, d, c, AN)));
export default {
  y: "Quyển sổ nhích sang phải lấy đà, trang trên lật hé lên quanh mép trái để lộ trang dưới, rồi khép phập xuống, sổ giật theo",
  // Đoạn hai mép còn sát nhau (nét dính thành vệt dày) nhảy qua trong 1 ms, đúng lúc viền trang dưới bật tắt: mép phải không thụt vào, mảng xám không ló ra. Mốc nằm ngay trước khung 116,7 và 566,7 ms.
  spec: spec(880, {
    root: { o: "12 12", tx: "125O 1.3, 370O -.4, 440L -.4, 580F .9, 625O 1.35, 770G -.25, 860G 0", r: "125O 2, 250O 0, 540L 0, 578F 1, 635O 4, 780G -.8, 865G 0" },
    ...lat(880, "115L 1, 116L .82, 370O .55, 440L .55, 565F .82, 566L 1", 1.05, 1.05, [101, 588], [115, 565], [115, 116, 370, 440, 565, 566]),
  }, { tron: true }),
  ve: {
    outline: vien(1) + chu((n, d) => net(n, d, 2)),
    "outline-duo": mo(0.3, mang("than", GIAY, 2), to((n, d) => mang(n, d, 2, AN))) + vien(1) + chu((n, d) => net(n, d)),
    fill: tam(1),
    "fill-duo": mo(0.4, tam(2)) + chu((n, d) => net(n, d)),
  },
};
