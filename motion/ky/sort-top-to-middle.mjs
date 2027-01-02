import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-top-to-middle: dòng trên là máng trượt, nhấc đầu trái quanh tâm khúc cong (17,5 8,5) nên máng luôn tiếp xúc với vòng; mũi trượt ngang trên dòng giữa bằng một nét liền. =====
const TOI = 14, RAD = Math.PI / 180, so = (x) => `${+x.toFixed(2)}`;
/** Dòng dưới: [võng giữa mấy đơn vị, đầu trái oằn xuống mấy đơn vị như ván nhún]. */
const vong = ([v, e]) => `M${so(3 + 0.1 * v + 0.05 * Math.abs(e))} ${so(19 + e)}Q${so(9.5 + 0.8 * Math.abs(e))} ${so(19 + 2 * v)} ${so(21 - 0.1 * v)} 19`;
/** Nền Outline Duo ở một độ nghiêng của máng: mép trên nằm dưới nét máng nên đổi theo nấc không lộ. */
const long = ([g]) => { const c = Math.cos(g * RAD), n = Math.sin(g * RAD), [x, y] = [17.5 + 3.5 * n, 8.5 - 3.5 * c]; return `M${so(x - 14.8 * c)} ${so(y - 14.8 * n)}L${so(x)} ${so(y)}A3.5 3.5 0 0 1 17.5 12H2.67Z`; };
/** nghieng: máng nghiêng (độ, dương là nhấc đầu trái); mui: mũi dời (âm là sang trái); tuot: cả mũi tên dời; gach: kênh của mẩu gạch; vo, oan: dòng dưới võng giữa, oằn đầu trái mấy đơn vị. Mọi mốc viết bằng số khung 60 Hz. */
export const mangTruot = (dur, { nghieng, mui, tuot, gach, vo, oan = "1L 0" }, sai = 0.3, yen = 0.1) => {
  const kenh = (m) => Object.fromEntries(Object.entries(m).map(([a, v]) => [a, a === "o" ? v : k60(v)])), M = k60(mui), f = doc("tx", M, dur), V = doc("tx", k60(vo), dur), W = doc("tx", k60(oan), dur), op = hienDong(dur);
  const Z = gomNac(dur, (t) => [V(t), W(t)], [0, 0], (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]), "n", sai, yen);
  const G = doc("tx", k60(nghieng), dur), L = gomNac(dur, (t) => [G(t)], [0], (p, q) => Math.abs(p[0] - q[0]) / 5, "m", 0.4, 0.3);
  return { nac: Z.nac, long: L.nac, spec: spec(dur, {
    tuot: { o: "12 12", ...kenh(tuot) }, yen: yenNghi(dur), doc: { o: "17.5 8.5", up: "tuot", r: k60(nghieng), op }, cua: { o: "12 12", up: "tuot", op },
    hang: gon({ o: "12 12", up: "tuot", op, d: gonMoc((t) => (1 - (5.1667 - f(t)) / TOI) / 1.01, dur, 0.002, nutCua(M), 0, 4) }), mui: { o: "12.3333 12", up: "tuot", tx: M, op }, gach: { o: "5.6667 12", ...kenh(gach) }, ...Z.parts, ...Object.fromEntries(Object.entries(L.parts).map(([k, p]) => [k, { ...p, up: "tuot" }])),
  }, { tron: true }) };
};
const MUI = "M15.3333 9 12.3333 12 15.3333 15", RAY = "M3 5H17.5c1.9333 0 3.5 1.5667 3.5 3.5h0c0 1.9333-1.5667 3.5-3.5 3.5h-5.1667";
const TO = "M17.5 4H3c-.552 0-1 .448-1 1s.448 1 1 1H17.5c1.3787 0 2.5 1.1213 2.5 2.5s-1.1213 2.5-2.5 2.5h-2.752l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h2.752c2.4813 0 4.5-2.0187 4.5-4.5s-2.0187-4.5-4.5-4.5Z";
export const veMang = ({ nac, long: nacLong }) => {
  // Đoạn gập diện tích 0 nới khung bao cho máng, gạch lúc nghiêng khỏi răng cưa.
  const ray = (c) => net("doc", "M3 5H17.5a3.5 3.5 0 0 1 2.4749 5.9749", c, AN) + net("cua", "M21 8.5a3.5 3.5 0 0 1 -3.5 3.5", c, AN) + net("hang", `M17.5 12H${17.5 - TOI}`, c, AN) + net("mui", MUI, c, AN), gach = net("gach", "M3 12H8.3333"), day = (c) => net("ny", "M3 19H21", c) + netNac(nac, "n", vong, c);
  const nghi = (c) => net("yen", RAY, c) + net("yen", MUI, c);
  return {
    outline: day(1) + gach + nghi(2) + ray(2), "outline-duo": mo(0.3, mang("my", "M2.6667 5.3333H17.6667C19.5076 5.3333 21 6.8257 21 8.6667V8.6667C21 10.5076 19.5076 12 17.6667 12H2.6667V5.3333Z", 2), netNac(nacLong, "m", long, 2).replace(/fill="none"[^>]*?style="[^"]*"/, 'style="fill:var(--hi-c2,currentColor)"')) + day(1) + gach + nghi(1) + ray(1),
    fill: day(1) + gach + mang("yen", TO, 2) + ray(2), "fill-duo": mo(0.4, day(2)) + gach + mang("yen", TO) + ray(1),
  };
};
const B = mangTruot(950, {
  nghieng: "8L 0, 18S 14, 25L 14, 31S 5, 36S 9, 48S -1, 55S 0", mui: "10S 2.5, 12L 2.5, 19F -1.5, 22O -1.8, 29S 1.4, 36F -1.1, 38L -1.1, 47S .2, 54S 0",
  tuot: { ty: "10S -.3, 12L -.3, 21F 1, 23L 1, 30S 0, 37F .5, 46S 0" },
  gach: { tx: "18.7L 0, 23O -1.85, 31S -.6, 36L -.6, 39O -1.3, 49S 0", ty: "15L 0, 21F 1, 23L 1, 30S 0, 37F .5, 46S 0" }, vo: "18L 0, 23O 2.4, 30S .2, 35L .2, 39O 1.3, 46S -.3, 54S 0",
});
export default {
  y: "Cầu trượt: dòng trên nhấc đầu trái dựng thành máng dốc, mũi tên lùi vào khúc cong rồi bị đổ tuột ra, húc mẩu gạch dạt đi, dội lại húc thêm nhịp nhỏ nữa, dòng dưới võng xuống đỡ hai lần theo, rồi máng hạ nằm ngang",
  spec: B.spec, ve: veMang(B),
};
