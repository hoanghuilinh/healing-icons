import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { mauDuong, yenDong } from "./chats.mjs";
// Bút của cả họ pen-writing chia hai khúc lồng nhau dọc thân: khúc ngòi và khúc đuôi. Lúc bút dựng đứng (chĩa về phía mắt nhìn) khúc đuôi trượt vào nên bút ngắn lại mà nét vẫn đủ dày.
const NGOI = "M14.6777 13.3636L9.728 18.3133C8.4653 19.576 3.6667 20.3333 3.6667 20.3333C3.6667 20.3333 4.4253 15.536 5.688 14.2733L10.6377 9.3236", DUOI = "M14.5475 13.4938L19.4973 8.544C20.6133 7.428 20.6133 5.6187 19.4973 4.504C18.3813 3.388 16.572 3.388 15.4573 4.504L10.5075 9.4538";
const NGOIF = "M4.8067 14.2093C3.656 15.3613 2.9387 18.7507 2.6827 20.1547C2.624 20.4773 2.728 20.8093 2.96 21.0413C3.1493 21.2307 3.404 21.3347 3.6667 21.3347C3.7253 21.3347 3.7853 21.3293 3.8453 21.3187C5.2493 21.064 8.6387 20.3467 9.7907 19.1947L15.4 13.5854L15.7 11.87L12.13 8.3L10.416 8.6Z", DUOIF = "M9.61 9.4061L15.2187 3.7974C16.5507 2.468 18.872 2.468 20.2027 3.7987C21.576 5.1734 21.576 7.408 20.2027 8.7827L14.5954 14.39L12.6 14.2L9.8 11.4Z";
const NGOID = "M4.8009 14.2013C3.6502 15.3533 2.9329 18.7427 2.6769 20.1467C2.6182 20.4693 2.7222 20.8013 2.9542 21.0333C3.1435 21.2227 3.3982 21.3267 3.6609 21.3267C3.7195 21.3267 3.7795 21.3213 3.8395 21.3107C5.2435 21.056 8.6329 20.3387 9.7849 19.1867L15.4 13.5716L15.7 11.87L12.13 8.3L10.4 8.6022Z", DUOID = "M9.6 9.4022L15.2129 3.7893C16.5436 2.46 18.8663 2.46 20.1969 3.7907C21.5703 5.1653 21.5703 7.4 20.1969 8.7747L14.59 14.3816L12.6 14.2L9.8 11.4Z";
export const MUI = [3.6667, 20.3333];
export const DO = 180 / Math.PI, CAN = Math.SQRT1_2, CUOI = mauDuong(DUOI, 0.5);
/** Viền bút lúc t (tâm nét, chưa tính phần đuôi thụt vào). */
export const vienBut = (x, y, r, t) => { const g = r(t) / DO, a = Math.cos(g), b = Math.sin(g); return [...mauDuong(NGOI, 0.5), ...CUOI].map(([u, v]) => [x(t) + (u - MUI[0]) * a - (v - MUI[1]) * b, y(t) + (u - MUI[0]) * b + (v - MUI[1]) * a]); };
/** Bút đi theo ngòi. x, y: ngòi đang ở đâu (toạ độ khung); r: nghiêng thêm (âm là dựng lên rồi ngả sang trái); bien: [mép trái trên, mép phải dưới] mà tâm nét không được vượt, khúc đuôi tự thụt vào cho vừa. */
export const butDi = (dur, { x, y, r }, bien = [1.2, 22.8]) => {
  const n = Math.round(dur * 0.06), lui = (p, c) => [p[0] - c * CAN, p[1] + c * CAN];
  const dat = (t) => { const g = r(t) / DO, a = Math.cos(g), b = Math.sin(g); return ([u, v]) => [x(t) + (u - MUI[0]) * a - (v - MUI[1]) * b, y(t) + (u - MUI[0]) * b + (v - MUI[1]) * a]; };
  const can = Array.from({ length: n + 1 }, (_, i) => { const M = dat((dur * i) / n); let c = 0; while (c < 6.6 && CUOI.some((p) => M(lui(p, c)).some((v) => v < bien[0] || v > bien[1]))) c += 0.05; return c; });
  // Thụt vào và dài ra êm: mỗi khung tối đa 0,7 đơn vị, luôn đủ ngắn.
  const em = can.map((_, i) => Math.max(...can.map((c, j) => c - 0.7 * Math.abs(i - j)))), em2 = em.map((c, i) => (i && i < n ? Math.max(c, (em[i - 1] + 2 * c + em[i + 1]) / 4) : 0));
  const rut = (t) => { const k = Math.min(n - 1e-6, (t / dur) * n), i = Math.floor(k); return em2[i] + (em2[i + 1] - em2[i]) * (k - i); };
  return {
    but: khung(dur, MUI.join(" "), undefined, (t) => ({ tx: x(t) - MUI[0], ty: y(t) - MUI[1], r: r(t) })),
    duoi: em2.some((c) => c > 0.01) ? khung(dur, "12 12", "but", (t) => ({ tx: -rut(t) * CAN, ty: rut(t) * CAN })) : { o: "12 12", up: "but", tx: "0L 0" },
  };
};
/** Đọc một dãy mốc thành hàm theo thời gian, cộng thêm goc. */
export const doc = (dur, s, goc = 0) => { const T = track("tx", s, dur); return (t) => goc + tai(T, t); };
/** Đoạn mực ngang từ a(t) tới b(t); vẽ bằng `veDoan`. */
const DAI = 22;
export const doanMuc = (dur, y, a, b, op) => ({ ...khung(dur, `0 ${y}`, undefined, (t) => ({ tx: a(t), d: (1 - Math.max(0, b(t) - a(t)) / (DAI + 4.5)) / 1.01 })), op });
export const veDoan = (ten, y, c) => net(ten, `M0 ${y}h${DAI}v1.5v-3`, c, AN);
/** Bốn kiểu: muc(c) là phần nét mực, màu c. */
export const veButMuc = (muc) => ({
  outline: muc(2) + net("duoi", DUOI) + net("but", NGOI),
  "outline-duo": mo(0.3, mang("but", NGOI + "Z", 2) + mang("duoi", "M16 12.04L19.4973 8.544C20.6133 7.428 20.6133 5.6187 19.4973 4.504C18.3813 3.388 16.572 3.388 15.4573 4.504L9.5 10.4612L13.54 14.5Z", 2)) + muc(1) + net("duoi", DUOI) + net("but", NGOI),
  fill: mang("duoi", DUOIF) + mang("but", NGOIF) + muc(2),
  "fill-duo": mo(0.4, mang("duoi", DUOID, 2), mang("but", NGOID, 2)) + muc(1),
});
const Y = 20.3333;
/** Một nhát gạch. bat: lúc mực bị hút hết vào ngòi và nhát gạch bắt đầu; het: gạch xong; nha: đầu trái nét rút về [từ, tới]; lui: đầu mực nằm sau ngòi bao nhiêu. */
export const motNhat = (dur, { x, y, r, hut: [h0, h1], bat, het, nha: [n0, n1], lui = 0.5, bien }) => {
  const X = doc(dur, x, MUI[0]), V = doc(dur, y, MUI[1]), R = doc(dur, r), op = yenDong(dur), trai = X(bat) + lui;
  const em = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const goc = (t) => X(t) + lui, dau = (t) => (t < bat ? 13.3333 + (goc(t) - 13.3333) * em(t, h0, h0 + (h1 - h0) * 0.62) : trai + (13.3333 - trai) * em(t, n0, n1));
  const giot = bat - h1 > 10 ? 0 : 0.35, cuoi = (t) => (t < bat ? Math.max(goc(t) + giot, 20.3333 + (goc(t) - 20.3333) * em(t, h0 + (h1 - h0) * 0.2, h1)) : t < het ? Math.max(trai + giot, X(t) - lui) : X(het) - lui + (20.3333 - X(het) + lui) * em(t, n0, n1));
  return { ...butDi(dur, { x: X, y: V, r: R }, bien), yen: { o: "12 12", op: op.yen }, muc: doanMuc(dur, Y, dau, cuoi, bat - h1 > 10 ? `0L 0, 1L 1, ${h1 - 9}L 1, ${h1 - 8}L 0, ${bat + 8}L 0, ${bat + 9}L 1, ${dur - 3}L 1, ${dur - 2}L 0` : op.dong) };
};
const DUR = 900;
export default {
  y: "Bút dựng lên hút nét mực cũ trôi tuột vào ngòi, rồi vung một nhát dứt khoát từ mép trái sang mép phải, để lại vạch thẳng chạy suốt đáy, bút nhấc bay về, vạch thu lại vừa chỗ cũ",
  spec: spec(DUR, motNhat(DUR, {
    x: "165S -1.3, 200L -1.3, 430G 17.1, 475L 17.1, 730G -.4, 860G 0", y: "475L 0, 565O -2.2, 740G .3, 860G 0", r: "165S -17, 200L -17, 430G -59, 475L -59, 730G 3, 860G 0",
    hut: [15, 206], bat: 207, het: 430, nha: [450, 640],
  }), { tron: true }),
  ve: veButMuc((c) => net("yen", "M13.3333 20.3333H20.3333", c) + veDoan("muc", Y, c)),
};
