import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// ===== Dùng chung: vách (x = 8,3333) cao hết hộp và mũi V (sidebar-left-hide, -show). Vách chỉ dời ngang; khoang trái là cả hộp bị miếng che đi theo vách, một mảng nên mép không chồng nhau. =====
/** Hai cánh mũi V quanh chóp. T: { chop, canh: [trên, dưới], huong: 1 chỉ sang phải, -1 sang trái }. moc là hàm hoặc dãy mốc: tx, ty, r (cả mũi), cup (độ, dương là hai cánh khép nhọn). */
export const muiV = (dur, { chop, canh, huong }, moc) => {
  const f = Object.fromEntries(["tx", "ty", "r", "cup"].map((k) => [k, typeof moc[k] === "function" ? moc[k] : moc[k] ? doc("tx", moc[k], dur) : null]));
  const mot = (h) => ({ o: chop.join(" "), ...(f.tx ? { tx: ghi(f.tx, dur) } : {}), ...(f.ty ? { ty: ghi(f.ty, dur) } : {}), r: ghi((t) => (f.r ? f.r(t) : 0) + h * huong * (f.cup ? f.cup(t) : 0), dur) });
  return { bp: { canhA: mot(-1), canhB: mot(1) }, ve: (g) => canh.map((e, i) => g(i ? "canhB" : "canhA", `M${chop.join(" ")}L${e.join(" ")}`)).join("") };
};
/** Vách lùi vào vùng góc bo thì ngắn lại theo cung, để đầu vách không thò ra ngoài góc.
 * vach: mốc hay hàm quãng vách dời ngang (âm là thu khoang trái); mui: như `muiV`; ca: cả hộp.
 */
export const vachV = (dur, T, { vach, mui, ca: { o = "12 12", ...ca } }) => {
  const M = muiV(dur, T, mui), W = typeof vach === "function" ? vach : doc("tx", vach, dur), V = { tx: ghi(W, dur), sy: ghi((t) => { const x = Math.max(0, 5 - 8.3333 - W(t)); return 1 - (2.6667 - Math.sqrt(2.6667 ** 2 - x * x)) / 8.3333; }, dur) }, khoi = (d, x, c) => khoet(den("vach", `M${x} -6H60V30H${x}Z`), mang("hop", d, c)), v = (c) => net("vach", "M8.3333 3.6667V20.3333", c) + M.ve((p, d) => net(p, d, c));
  return {
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ vach: { o: "8.3333 12", ...V }, ...M.bp }) }, { tron: true }),
    ve: {
      outline: v(2) + net("hop", VO), "outline-duo": mo(0.3, khoi(VO, 8.3333, 2)) + v(1) + net("hop", VO),
      fill: M.ve((p, d) => net(p, d, 2)) + khoi(VO, 9.3333) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + khoi(KHOI, 9.3333) + M.ve((p, d) => net(p, d)),
    },
  };
};
// ===== sidebar-left-hide: vách đi đúng bằng mũi kể từ lúc khe còn 0,62 =====
const T = { chop: [13, 12], canh: [[16.3333, 8.6667], [16.3333, 15.3333]], huong: -1 }, CHAM = 13 - 8.3333 - 2.62;
/** mui: mốc mũi; ve: mốc vách tự bật về, tính từ lúc `buong`. */
export const dayVach = (dur, { mui, cup, ve, buong, ca }) => {
  const X = doc("tx", mui, dur), W = doc("tx", ve, dur);
  return vachV(dur, T, { vach: (t) => (t <= buong ? Math.min(0, X(t) + CHAM) : W(t)), mui: { tx: X, cup }, ca });
};
export default {
  y: "Đẩy cửa lùa: mũi V lùi lấy đà rồi đẩy vách trượt một mạch dài sang trái, khoang trái thu hẹp tới khi vách dính liền vào mép hộp, hộp giật theo, giữ một nhịp cho thấy khoang chính rộng ra, rồi vách bật về quá một chút hất mũi V về chỗ",
  ...gon(dayVach(880, {
    mui: "130S 1.1, 155L 1.1, 360G -7.1, 490L -7.1, 660G .6, 780S -.1, 860S 0", cup: "155L 0, 245S 6, 360O -9, 490L -9, 640G 3, 780S 0",
    ve: "490L -5.0533, 660G .45, 770S -.12, 850S 0", buong: 490,
    ca: { tx: "130S .25, 160L .25, 290S 0, 385O -1, 490L -1, 660G .35, 800S 0" },
  })),
};
