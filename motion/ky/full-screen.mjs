import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho full-screen, -2, -3, -4: màn hình giữa bốn góc khung rời =====
// Khác `bat` của expand.mjs (bốn góc nối nhau như tấm bạt): góc khung ở đây là miếng cứng, màn hình mới là vai chính, đổi cỡ THẬT bằng toạ độ (bốn cạnh dài ngắn riêng), nét luôn dày 2.
//   HÌNH  H = { khung: [x1, x2, y1, y2] đường giữa nét của bốn góc, man: [x1, x2, y1, y2] đường giữa nét của màn, du: một cạnh màn dài thêm nhiều nhất bao nhiêu (cả bản tự do) }.
//   GÓC   thứ tự 0 trên trái, 1 trên phải, 2 dưới phải, 3 dưới trái; mỗi góc { x, y: dời; ra: văng xa tâm mỗi trục; r: xoay quanh đúng góc đó }.
//   MÀN   { trai, phai, tren, duoi: cạnh đó nới ra (âm là thụt vào); x, y, r: dời, xoay cả màn quanh tâm khung }.
//   DÙNG  spec: manKhung(DUR, H, [g0, g1, g2, g3], man), ve: veManKhung(H).
const so = (n) => +n.toFixed(4), G4 = [0, 1, 2, 3], DAU = [[-1, -1], [1, -1], [1, 1], [-1, 1]], HUONG = [[1, 0], [0, 1], [-1, 0], [0, -1]], BO = 2.6667, MOC = 1.5, NGAN = 0.25; // cạnh dừng trước góc một chút, góc chỉ do đầu tròn của cạnh kế vẽ: đỡ hai mép chồng nhau thành bướu
const dinh = ([x1, x2, y1, y2], i) => [DAU[i][0] < 0 ? x1 : x2, DAU[i][1] < 0 ? y1 : y2];
const dai = ([x1, x2, y1, y2], i) => (i % 2 ? y2 - y1 : x2 - x1), tong = (H, i) => dai(H.man, i) + H.du + 4 * MOC;
export const manKhung = (dur, H, goc, man) => {
  const op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], ham = (m, ks) => Object.fromEntries(ks.map((k) => [k, m[k] ? doc("tx", m[k], dur) : () => 0])), M = H.man, B = {};
  goc.forEach((m, i) => { const f = ham(m, ["x", "y", "ra", "r"]), [a, b] = DAU[i]; B["g" + i] = khung(dur, dinh(H.khung, i).join(" "), undefined, (t) => ({ tx: f.x(t) + a * f.ra(t), ty: f.y(t) + b * f.ra(t), ...(m.r ? { r: f.r(t) } : {}) })); });
  const c = ham(man, ["trai", "phai", "tren", "duoi"]), co = ["x", "y", "r"].some((k) => man[k]), up = co ? "man" : undefined;
  if (co) B.man = { o: "12 12", ...(man.x ? { tx: man.x } : {}), ...(man.y ? { ty: man.y } : {}), ...(man.r ? { r: man.r } : {}) };
  const n = (i, t) => (i % 2 ? c.tren(t) + c.duoi(t) : c.trai(t) + c.phai(t)), doi = ["trai", "phai", "tren", "duoi"].some((k) => man[k]);
  if (doi) {
    B.myen = { o: "12 12", up, op: op.yen };
    G4.forEach((i) => { const [a, b] = DAU[i], L = tong(H, i); B["c" + i] = { ...khung(dur, dinh(M, i).join(" "), up, (t) => ({ tx: a * (a < 0 ? c.trai : c.phai)(t), ty: b * (b < 0 ? c.tren : c.duoi)(t), d: (1 - Math.max(0.02, dai(M, i) + n(i, t) - NGAN) / L) / 1.01 }), DOI), op: op.dong }; });
    const mo_ = (t) => Math.max(0.02, 1 + n(1, t) / dai(M, 1)); // màn dẹt thành vạch thì ruột nằm gọn dưới nét, không kéo dài theo (kéo dài thì hai đầu vạch có vệt mờ)
    B.ruot = khung(dur, `${so((M[0] + M[1]) / 2)} ${so((M[2] + M[3]) / 2)}`, up, (t) => ({ tx: (c.phai(t) - c.trai(t)) / 2, ty: (c.duoi(t) - c.tren(t)) / 2, sx: Math.max(0.02, 1 + (Math.min(n(0, t), 0) + Math.max(n(0, t), 0) * Math.min(1, mo_(t) / 0.33)) / dai(M, 0)), sy: mo_(t) }));
  }
  const { man: cung, ...khac } = B; return spec(dur, { ...(cung ? { man: cung } : {}), ...nhe(khac) }, { tron: true });
};
/** Một góc khung. */
const veGocK = (H, c) => G4.map((i) => { const [x, y] = dinh(H.khung, i), [a, b] = DAU[i], k = BO * 0.4475, e = BO * 2, P = (u, v) => `${so(x - a * u)} ${so(y - b * v)}`; return net("g" + i, `M${P(0, e)}L${P(0, BO)}C${P(0, k)} ${P(k, 0)} ${P(BO, 0)}L${P(e, 0)}`, c); }).join("");
/** Ba phần của màn: viền (nét), ruột (mảng tới đường giữa nét), khối tô. doi: màn có đổi cỡ không. */
const veMan = (H, doi) => {
  const M = H.man, [x1, x2, y1, y2] = M, v = `M${x1} ${y1}H${x2}V${y2}H${x1}Z`, ten = doi ? "myen" : "man";
  const canh = (c) => (doi ? G4.map((i) => { const [x, y] = dinh(M, i), [a, b] = HUONG[i], l = dai(M, i) + H.du, k = (s) => `l${so(-b * s) + 0} ${so(a * s) + 0}`; return net("c" + i, `M${x} ${y}l${so(a * l)} ${so(b * l)}${k(MOC)}${k(-2 * MOC)}${k(MOC)}`, c, AN); }).join("") : "");
  const ruot = (c) => mang(doi ? "ruot" : "man", v, c);
  return { vien: (c) => net(ten, v, c) + canh(c), ruot, to: (c) => (doi ? ruot(c) : "") + mang(ten, `M${x1} ${so(y1 - 1)}H${x2}A1 1 0 0 1 ${so(x2 + 1)} ${y1}V${y2}A1 1 0 0 1 ${x2} ${so(y2 + 1)}H${x1}A1 1 0 0 1 ${so(x1 - 1)} ${y2}V${y1}A1 1 0 0 1 ${x1} ${so(y1 - 1)}Z`, c) + canh(c) };
};
export const veManKhung = (H, doi = true) => {
  const m = veMan(H, doi);
  return { outline: veGocK(H, 1) + m.vien(2), "outline-duo": mo(0.3, m.ruot(2)) + m.vien(1) + veGocK(H, 1), fill: veGocK(H, 1) + m.to(2), "fill-duo": mo(0.4, veGocK(H, 2)) + m.to(1) };
};
// ===== full-screen =====
export const H = { khung: [2.3333, 21.6667, 3.6667, 20.3333], man: [6.3333, 17.6667, 7.6667, 16.3333], du: 12 };
/** Màn hình huých sang từng bên rồi vươn cao. trai, phai: [góc khung bên đó x, cạnh màn]; doc: [góc khung y, cạnh màn]; nga: mốc xoay của góc khung khi bị huých. */
export const huych = (dur, { trai, phai, doc: d, nga = {}, r }) => {
  const am = (s) => s.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", ");
  const g = (m, tren, xoay) => ({ x: m[0], y: tren ? am(d[0]) : d[0], r: xoay && (tren ? xoay : am(xoay)) });
  const T = [am(trai[0])], P = [phai[0]];
  return manKhung(dur, H, [g(T, true, nga.trai), g(P, true, nga.phai), g(P, false, nga.phai), g(T, false, nga.trai)], { trai: trai[1], phai: phai[1], tren: d[1], duoi: d[1], r });
};
export default {
  y: "Màn hình chật chội trong khung: co vai lại, huých cạnh trái làm hai góc bên trái dạt ra, huých cạnh phải làm hai góc bên phải dạt ra, rồi vươn cao hết cỡ đội cả bốn góc tách lên xuống, khung ôm lại",
  spec: huych(920, {
    trai: ["140S -1.3, 228L -1.3, 285O .95, 560L .95, 720G -.3, 850G 0", "140S -1.6, 165L -1.6, 228F .4, 285O 2.6, 400S 2.15, 560L 2.15, 720G -.3, 850G 0"],
    phai: ["140S -1.3, 348L -1.3, 405O .95, 560L .95, 720G -.3, 850G 0", "140S -1.6, 285L -1.6, 348F .4, 405O 2.6, 480S 2.15, 560L 2.15, 720G -.3, 850G 0"],
    doc: ["140S -.8, 462L -.8, 535O 2.3, 575L 2.3, 720G -.4, 860G 0", "140S -1, 400L -1, 462F .9, 530O 3.95, 580S 3.2, 720G -.3, 860G 0"],
  }),
  ve: veManKhung(H),
};
