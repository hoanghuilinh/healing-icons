import { spec, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
export const HINH = { mui: [20.3333, 12], huong: [1, 0], dai: 12.6667, toi: 18.5, canh: 7.5425, vach: { tam: [3.6667, 12], huong: [1, 0], dai: 16.6667, khuc: 6 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = ["M15.7067 5.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.6267 3.6267H7.6667c-.552 0-1 .448-1 1s.448 1 1 1h10.252l-3.6267 3.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l5.3333-5.3333c.3907-.3907.3907-1.024 0-1.4147l-5.3333-5.3333Z", "M15.7067 5.96C15.316 5.5693 14.6827 5.5693 14.292 5.96 13.9013 6.3507 13.9013 6.984 14.292 7.3747L17.9187 11.0013H7.6667C7.1147 11.0013 6.6667 11.4493 6.6667 12.0013 6.6667 12.5533 7.1147 13.0013 7.6667 13.0013H17.9187L14.292 16.628C13.9013 17.0187 13.9013 17.652 14.292 18.0427 14.4867 18.2373 14.7427 18.336 14.9987 18.336 15.2547 18.336 15.5107 18.2387 15.7053 18.0427L21.0387 12.7093C21.4293 12.3187 21.4293 11.6853 21.0387 11.2947L15.7053 5.9613 15.7067 5.96Z"];
const so = (n) => +n.toFixed(2), K = 50 / 3;
/** Mốc x, chân đuôi, bướu ở từng khung hình có bướu; khung liền nhau giống nhau thì gộp. */
const khungBuou = (dur, moc) => {
  const [X, C, B] = [1, 2, 3].map((j) => doc("tx", moc.map((m) => `${m[0]} ${m[j]}`).join(", "), dur)), ra = [];
  for (let i = 1; i < dur / K - 1; i++) { const t = i * K, c = C(t) - X(t), h = B(t), q = ra.at(-1); if (h < 0.2) continue; if (q && q.b === i && Math.abs(q.c - c) + Math.abs(q.h - h) < 0.15) q.b = i + 1; else ra.push({ a: i, b: i + 1, c, h }); }
  return ra;
};
/**
 * Sâu đo: mũi tên mảnh có thân gù lên thành bướu. moc: [ms và đường cong, mũi đi tới, chân đuôi đi tới, bướu cao]. them: mốc khác của tenManh (cup...).
 * Lúc phẳng là nét liền; lúc gù thì mỗi khung hình hiện một nét cong vẽ sẵn (trơn, không có khớp), đổi nét ở mocDoi trong 0,6 ms (không khung nào hiện hai nét hay nét mờ; mốc tắt trừ 1 ms vì track() tự cho phần sắp ẩn ở lại thêm 1 ms). Mọi thứ nằm trong "ten" nên đầu bướu luôn dính mũi.
 */
export const sauDo = (dur, H, moc, them = {}) => {
  const s = (f) => moc.map((m) => `${m[0]} ${so(f(m))}`).join(", "), o = tenManh(dur, H, { x: s((m) => m[1]), duoi: s((m) => m[2] - m[1]), ...them }), G = khungBuou(dur, moc), t = (i) => mocDoi(i, dur);
  const tat = []; for (const g of G) { const q = tat.at(-1); if (q && q[1] === g.a) q[1] = g.b; else tat.push([g.a, g.b]); }
  o.tl.op = `0L 0, 1L 1, ${tat.map(([a, b]) => `${so(t(a) - 1)}L 1, ${so(t(a) - 0.4)}L 0, ${t(b)}L 0, ${so(t(b) + 0.6)}L 1`).join(", ")}, ${dur - 3}L 1, ${dur - 2}L 0`;
  G.forEach((g, i) => { o["g" + i] = { o: "12 12", up: "ten", op: `0L 0, ${t(g.a)}L 0, ${so(t(g.a) + 0.6)}L 1, ${so(t(g.b) - 1)}L 1, ${so(t(g.b) - 0.4)}L 0` }; });
  return o;
};
/** Nét bướu của mọi khung hình: đỉnh bướu lệch về đuôi (65%) để không chạm cánh mũi. */
export const veBuou = (dur, H, moc) => khungBuou(dur, moc).map(({ c, h }, i) => {
  const [dx, dy] = H.huong, d = H.dai - c, a = 0.65 * d, b = d - a, n = 0.3642, p = (f, v) => `${so(H.mui[0] - f * dx + v * dy)} ${so(H.mui[1] - f * dy - v * dx)}`;
  return `<path data-part="g${i}" ${AN} d="M${p(0, 0)}C${p(n * a, 0)} ${p(a - n * a, h)} ${p(a, h)}C${p(a + n * b, h)} ${p(d - n * b, 0)} ${p(d, 0)}"/>`;
}).join("");
/** Bốn style: mũi tên và vạch như veManh, thêm các nét bướu. */
export const veSau = (dur, H, ten, moc) => Object.fromEntries(Object.entries(veManh(H, ten)).map(([k, s]) => [k, `${s}<g data-lop="" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">${veBuou(dur, H, moc)}</g>`]));
const DUR = 900;
// Chân đuôi ở x = 7,67 + chan, vạch ở 3,67: chan = vong - 4 là đuôi bám giữa nét vạch.
const MOC = [["133.333S", -0.9, -3.9, 0], ["316.667G", 2.5, -3.1, 0], ["333.333L", 2.5, -3, 0], ["500S", 2.5, 1.2, 4], ["550L", 2.4, 1.2, 4], ["700S", 0.5, 0.2, 0], ["766.667S", -0.4, -0.3, 0], ["850S", 0, 0, 0]];
export default {
  y: "Mũi tên bò ra như con sâu đo: đuôi bám lại vạch, đầu rướn tới kéo thân dài ra làm vạch cong theo, vạch nhả thì đuôi rút lên, lưng gù cao thành bướu, rồi duỗi lưng nằm phẳng",
  spec: spec(DUR, {
    ...sauDo(DUR, HINH, MOC, { cup: "133S 0, 316G 8, 333L 8, 430O -6, 550L -6, 700S 2, 850S 0" }),
    ...vachVong(DUR, HINH.vach, { vong: "133L 0, 316.667G .9, 333.333L 1, 395O -1, 465S .7, 530S -.4, 600S .15, 670S 0" }),
  }, { tron: true }),
  ve: veSau(DUR, HINH, TEN, MOC),
};
