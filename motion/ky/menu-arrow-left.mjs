import { spec, net, mo } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dayNoi, veDay } from "./connected-dots.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung cho menu-arrow-left, menu-arrow-right: dòng giữa là mũi tên dài, hai dòng ngắn trên dưới =====
//   HÌNH  MENU(h): h -1 chỉ trái, 1 chỉ phải. dongHai(dur, h, tên, y, { goc, ngon, hien, ro }): goc, ngon là quãng dời ngang của đầu sát lề và đầu kia, dương là theo hướng mũi tên; hien: op riêng; ro: mốc cỡ của cả dòng lúc đã co thành chấm (để tan, mọc).
//   VẼ    veMenu(h, [[tên, y]...]) với các dòng động; dòng nghỉ là bộ phận `yen`.
const so = (n) => +n.toFixed(4), P = (h, x) => so(12 + h * x);
export const YT = 4.3333, YD = 19.6667;
export const MENU = (h) => ({ chop: [P(h, 9), 12], canh: [[P(h, 4.6667), 16.3333], [P(h, 4.6667), 7.6667]], duoi: [P(h, -9), 12] });
const LE = (h, y) => [[P(h, -9), y], [P(h, 0.3333), y]];
export const dongHai = (dur, h, ten, y, { goc, ngon, hien, ro }) => {
  const f = (m) => (m ? doc("tx", m, dur) : () => 0), a = f(goc), b = f(ngon), [A, B] = LE(h, y);
  return { [ten]: { ...dayNoi(dur, A, B, (t) => [A[0] + h * a(t), y], (t) => [B[0] + h * b(t), y]), ...(hien ? { op: hien } : {}), ...(ro ? { s: ro } : {}) } };
};
export const menu = (dur, h, ten, ...dong) => spec(dur, nhe({ ...tenKeo(dur, MENU(h), ten), yen: { o: "12 12", op: yenDong(dur).yen }, ...Object.assign({}, ...dong) }), { tron: true });
export const veMenu = (h, dong) => {
  const d = (c) => [YT, YD].map((y) => net("yen", `M${LE(h, y)[0].join(" ")}H${LE(h, y)[1][0]}`, c)).join("") + dong.map(([n, y]) => veDay(n, ...LE(h, y), c)).join(""), t = (c) => veTen(MENU(h), c), n = t(2) + d(1);
  return { outline: n, "outline-duo": t(1) + d(1), fill: n, "fill-duo": mo(0.4, d(2)) + t(1) };
};
const DUR = 900;
export default {
  y: "Mũi tên rụt vào, hai dòng kia dài ra cho bằng nhau thành hình menu ba gạch, rồi dòng giữa phóng vụt sang trái, giật hai dòng trên dưới thụt ngắn về lề phải như chung một sợi dây, rồi dây chùng, hai dòng thò ra lại",
  spec: menu(DUR, -1,
    { mui: "185S -5, 205L -5, 325F 1.2, 365O 1.75, 455L 1.75, 650G -.5, 800G 0", duoi: "185S -.5, 215L -.5, 340F 1.2, 400O 2.2, 470L 2.2, 670G -.25, 810G 0" },
    dongHai(DUR, -1, "t", YT, { goc: "230L 0, 385O -1.6, 470L -1.6, 680G .2, 810G 0", ngon: "185S 4.2, 215L 4.2, 375O -5.2, 470L -5.2, 680G .6, 830G 0" }),
    dongHai(DUR, -1, "d", YD, { goc: "260L 0, 415O -1.6, 500L -1.6, 710G .2, 840G 0", ngon: "195S 4.2, 245L 4.2, 405O -5.2, 500L -5.2, 710G .6, 860G 0" })),
  ve: veMenu(-1, [["t", YT], ["d", YD]]),
};
