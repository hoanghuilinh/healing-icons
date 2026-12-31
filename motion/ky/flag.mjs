import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Mép vải gốc là đúng một bước sóng dài 10,5: lặp nó ra hai bên cột rồi cho chạy trọn một bước thì khung cuối trùng hình nghỉ.
const DOAN = [[1.548, -1.0773, 3.008, -1.5227, 4.3747, -1.312], [2.2533, 0.3453, 2.9933, 2.2787, 5.2507, 2.6253], [1.3507, 0.2067, 2.808, -0.2227, 4.3747, -1.3133]];
const X = 5, Y = 4.32, B = 14, CAO = 8.7507, so = (n) => +n.toFixed(3);
const diem = [];
for (let k = -2, x = X - 2 * B, y = Y; k < 2; k++) for (const d of DOAN) { diem.push([x, y, x + d[0], y + d[1], x + d[2], y + d[3], x + d[4], y + d[5]]); x += d[4]; y += d[5]; }
const xuoi = (h) => diem.map((p) => `C${p.slice(2).map((v, i) => so(v + (i % 2 ? h : 0))).join(" ")}`).join("");
const nguoc = (h) => diem.toReversed().map((p) => `C${[p[4], p[5], p[2], p[3], p[0], p[1]].map((v, i) => so(v + (i % 2 ? h : 0))).join(" ")}`).join("");
const TREN = `M${X - 2 * B} ${Y}${xuoi(0)}`, DUOI = `M${X - 2 * B} ${Y + CAO}${xuoi(CAO)}`, VAI = `${TREN}V${so(diem.at(-1)[7] + CAO)}${nguoc(CAO)}Z`;
const MEP = "M19 4.32V13.072", COT = "M5 2.6667V21.3333";
// Độ cao của sóng tại x, để vải luôn dính đúng một chỗ trên cột trong lúc sóng chạy qua.
const cao = (x) => {
  const p = diem.find((q) => x <= q[6]) ?? diem.at(-1), b = (u, i) => (1 - u) ** 3 * p[i] + 3 * (1 - u) ** 2 * u * p[i + 2] + 3 * (1 - u) * u * u * p[i + 4] + u ** 3 * p[i + 6];
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (b(m, 0) < x) lo = m; else hi = m; }
  return b(lo, 1);
};
const cong = (x1, y1, x2, y2) => (x) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) lo = m; else hi = m; } return 3 * (1 - lo) ** 2 * lo * y1 + 3 * (1 - lo) * lo * lo * y2 + lo ** 3; };
const O = cong(0.23, 1, 0.32, 1), S = cong(0.37, 0, 0.63, 1), DUR = 900;
// Sóng: lùi vào cột, chạy trọn một bước ra mép ngoài, quá một chút rồi về.
const MOC = [[0, 0], [150, -2.1333, O], [640, 14.9333, S], [810, B, S], [DUR, B, S]];
const chay = (t) => { const i = MOC.findIndex((m, j) => j && t <= m[0]), [a, u] = MOC[i - 1], [b, v, e] = MOC[i]; return u + (v - u) * e((t - a) / (b - a)); };
const khung = Array.from({ length: 109 }, (_, i) => (DUR * i) / 108);
const ghi = (f) => khung.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
// Bộ máy lược bớt khung lệch dưới 0,3 độ, riêng cho từng mảnh, nên sóng và mép có thể lệch nhau 0,05 đơn vị thành cục ở góc.
// Rung 0,012 đơn vị (mắt không thấy) buộc mọi mảnh giữ đủ 60 khung/giây như nhau.
const GIU = Array.from({ length: 55 }, (_, i) => `${so((DUR * i) / 54)}L ${i % 2 ? 0.016 : 0}`).join(", ");
// Quay và nghiêng xiên cùng một góc = kéo mép ngoài lên xuống, mép ở cột đứng yên.
const PHAT = "160O 9, 230G 8, 470G -9, 560G -8, 740G 2, 880G 0";
// Cắt nét ở mép ngoài theo đúng hướng của sóng (cat1, cat2), để đầu nét nằm gọn trong góc bo của mép. Đầu trong chui dưới cột.
// Lúc nghỉ sóng tới mép ngoài dốc lên GOC0 độ: nửa mặt phẳng cắt nghiêng sẵn chừng ấy.
const goc = (t) => { const x = X + B - chay(t); return Math.atan2(cao(x + 0.0267) - cao(x - 0.0267), 0.0533); };
const nuaNghieng = (y, tu, den) => { const a = goc(0), q = (u, v) => `${so(19 + u * Math.cos(a) - v * Math.sin(a))} ${so(y + u * Math.sin(a) + v * Math.cos(a))}`; return `M${q(0, tu)}L${q(53.3333, tu)}L${q(53.3333, den)}L${q(0, den)}Z`; };
const doGoc = (t) => ((goc(t) - goc(0)) * 180) / Math.PI;
const NEN = '<path data-part="vai" fill="#000" d="M-53.3333-53.3333H5V77.3333H-53.3333zM19 5.2H19.8667V-53.3333H77.3333V77.3333H19.8667V12.2H19z"/>' + den("cat1", nuaNghieng(4.32, -53.3333, 1.0667)) + den("cat2", nuaNghieng(13.072, -1.0667, 53.3333));
const vai = (...k) => khoet(NEN, k.join("")), day = (c) => net("song", TREN + DUOI, c), nen = (c) => mang("song", VAI, c), mep = (c) => net("vai", MEP, c);
export default {
  y: "Vải chùng xuống, gió thổi một làn sóng chạy từ cột ra mép ngoài, mép ngoài hất lên sau cùng rồi phẳng lại, cột đứng yên",
  spec: spec(DUR, {
    vai: { o: "5 8.6667", tx: GIU, ty: "150O .6667, 420G 1, 720G 0", r: PHAT, k: PHAT, sx: "160O .94, 240G .95, 545G 1.07, 730G .985, 880G 1" },
    song: { o: "5 8.6667", up: "vai", tx: ghi(chay), ty: ghi((t) => cao(X) - cao(X - chay(t))) },
    cat1: { o: "19 4.32", up: "vai", r: ghi(doGoc) },
    cat2: { o: "19 13.072", up: "vai", r: ghi(doGoc) },
  }, { tron: true }),
  ve: {
    outline: vai(day()) + mep() + net("cot", COT, 2),
    "outline-duo": vai(mo(0.3, nen(2)), day()) + mep() + net("cot", COT),
    fill: vai(nen(), day()) + mep() + net("cot", COT, 2),
    "fill-duo": mo(0.4, vai(nen(2), day(2)), mep(2)) + net("cot", COT),
  },
};
