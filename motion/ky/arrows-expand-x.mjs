import { spec, net, mang, mo } from "./_dung.mjs";
import { veManh } from "./arrow-down-to-line.mjs";
import { yenNghi } from "./arrow-trend-down.mjs";
import { chumTen } from "./arrows-all-directions.mjs";
// ===== Dùng chung cho arrows-expand-x, -y, arrows-filter, arrows-from-line-x, -y: hai mũi tên mảnh, mỗi mũi tô một màu riêng cả thân lẫn cánh =====
/** Phần động của một mũi { p, H }, cả thân và cánh cùng màu c (1 hoặc 2). H.khuc > 0 thì kèm khúc cong. */
export const veMui = ({ p, H }, c = 1) => {
  const s = veManh(H, ["", ""])["outline-duo"].replace(/<path [^>]*data-part="yen"[^>]*>/g, "").replace(/data-part="/g, `data-part="${p}`);
  return c === 1 ? s : s.replace(/<path data-part/g, '<path data-color="color-2" data-part').replace(/stroke="currentColor"/g, 'style="stroke:var(--hi-c2,currentColor)"').replace(/ fill="currentColor"/g, ' style="fill:var(--hi-c2,currentColor)"');
};
const so = (n) => +n.toFixed(4);
/** Nét nghỉ của một mũi: thân và đầu. */
export const yenMui = ({ H: { mui: [x, y], huong: [dx, dy], dai, canh } }, c = 1) => { const w = canh * Math.SQRT1_2, P = (f, v) => `${so(x + f * dx - v * dy)} ${so(y + f * dy + v * dx)}`; return net("yen", `M${P(0, 0)}L${P(-dai, 0)}`, c) + net("yen", `M${P(-w, -w)}L${P(0, 0)}L${P(-w, w)}`, c); };
/** Bốn style của hai mũi rời nhau; B là mũi màu phụ. to: đường bản tô lúc nghỉ [[fill A, fill B], [fill-duo A, fill-duo B]]. */
export const veHai = (A, B, to) => ({
  outline: yenMui(B, 2) + yenMui(A) + veMui(B, 2) + veMui(A), "outline-duo": yenMui(B) + yenMui(A) + veMui(B) + veMui(A),
  fill: mang("yen", to[0][1], 2) + mang("yen", to[0][0]) + veMui(B, 2) + veMui(A), "fill-duo": mo(0.4, mang("yen", to[1][1], 2), veMui(B, 2)) + mang("yen", to[1][0]) + veMui(A),
});
/** Mốc viết "@ms" được dời đi tre ms, cho mũi đi sau dùng chung một bộ mốc. */
export const tre = (moc, ms) => Object.fromEntries(Object.entries(moc).map(([k, s]) => [k, s.replace(/@([\d.]+)/g, (_, t) => +(+t + ms).toFixed(2))]));
export const haiMuiTen = (dur, A, B, a, b) => ({ yen: yenNghi(dur), ...chumTen(dur, [{ ...A, moc: a, tam: A.H.tam }, { ...B, moc: b, tam: B.H.tam }]) });

// ===== arrows-expand-x =====
const COC = { dai: 7.3333, toi: 12, canh: 6.1282, khuc: 0 };
export const TRAI = { p: "a", H: { ...COC, mui: [2.3333, 12], huong: [-1, 0] } }, PHAI = { p: "b", H: { ...COC, mui: [21.6667, 12], huong: [1, 0] } };
export const TO = [["M9.6667 11H4.748l2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-4.3333 4.3333c-.3907.3907-.3907 1.024 0 1.4147l4.3333 4.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267h4.9187c.552 0 1-.448 1-1s-.448-1-1-1Z", "M18.04 6.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267h-4.9187c-.552 0-1 .448-1 1s.448 1 1 1h4.9187l-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.3333-4.3333c.3907-.3907.3907-1.024 0-1.4147l-4.3333-4.3333Z"], ["M9.6667 11H4.7473L7.3736 8.3737C7.7643 7.9831 7.7643 7.3502 7.3736 6.9597 6.9829 6.5692 6.3501 6.569 5.9596 6.9597L1.6263 11.293C1.2356 11.6837 1.2356 12.3165 1.6263 12.7071L5.9596 17.0404C6.1549 17.2357 6.4108 17.3333 6.6667 17.3333 6.9225 17.3333 7.1784 17.2357 7.3737 17.0404 7.7644 16.6497 7.7644 16.0169 7.3737 15.6264L4.7475 13.0001H9.6668C10.2189 13.0001 10.6668 12.5522 10.6668 12.0001 10.6668 11.448 10.2188 11 9.6667 11Z", "M18.0404 6.9596C17.6497 6.5689 17.0169 6.5689 16.6264 6.9596 16.2359 7.3503 16.2357 7.9831 16.6264 8.3736L19.2527 10.9999H14.3333C13.7812 10.9999 13.3333 11.4477 13.3333 11.9999 13.3333 12.552 13.7812 12.9999 14.3333 12.9999H19.2527L16.6264 15.6261C16.2357 16.0168 16.2357 16.6496 16.6264 17.0401 16.8217 17.2355 17.0776 17.3331 17.3335 17.3331 17.5893 17.3331 17.8452 17.2355 18.0405 17.0401L22.3739 12.7068C22.7645 12.3161 22.7645 11.6833 22.3739 11.2928L18.0404 6.9596Z"]];
const DUR = 850;
const REM = {
  mui: "133.33S -2.4, @150L -2.4, @233.33F .6, @283.33O 1, @433.33L 1, @650S -.35, 820S 0",
  duoi: "133.33S -.7, @166.67L -.7, @266.67F 2.9, @333.33O 3.8, @450L 3.8, @666.67S -.5, 820S 0",
  cup: "133.33S -4, @150L -4, @233.33F 9, @316.67O -7, @450S -4, @650S 2, 820S 0",
};
export default {
  y: "Hai tấm rèm khép sát nhau ở giữa, rồi bị giật phăng ra hai bên: mũi chạy trước, mép rèm vuốt theo dồn cả thân về phía mũi, để hở toang khoảng giữa, rồi rèm buông dài trở lại",
  spec: spec(DUR, haiMuiTen(DUR, TRAI, PHAI, tre(REM, 0), tre(REM, 33.33)), { tron: true }),
  ve: veHai(TRAI, PHAI, TO),
};
