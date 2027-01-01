import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
export const TRAI = { d: [3.6667, 12], h: 180, L: 6.6, them: 7 }, PHAI = { ...TRAI, d: [20.3333, 12], h: 0 };
/** Kẹo kéo: vao = quãng áp vào giữa, ra = đỉnh đi quá, [t1..t5] = áp xong, đỉnh tới nơi, ngọn tuột, lắng. Ngọn dính giữ nguyên chỗ nên góc và độ dài cánh tính từ vị trí đỉnh. */
export const keoRa = (hinh, tre, { vao, ra, choi, t }, dur) => {
  const L = hinh.L, K = L * Math.SQRT1_2, [t1, t2, t3, t4] = t.map((v) => v + tre);
  const muot = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const tien = (x) => (x < t1 ? -vao * muot(0, t1, x) : x < t2 ? -vao + (ra + vao) * (1 - (1 - (x - t1) / (t2 - t1)) ** 2.6) : ra * (1 - muot(t3, t4, x)));
  // Ngọn so với đỉnh: dính tại chỗ tới lúc tuột, rồi bật về, xoè quá rồi khép lại đúng một lần.
  const nha = (lech) => (x) => { const a = t2 - 45 + lech, b = a + 85; return x < a ? 0 : x < b ? 1 + choi - (1 + choi) * (1 - (x - a) / (b - a)) ** 1.5 : 1 + choi * (1 - muot(b, t4 + 40, x)); };
  const canh = (lech) => { const N = nha(lech), v = (x) => { const keo = x < t1 ? 0 : vao + tien(x), w = N(x), lui = K + keo * (1 - w); return [Math.max(K * 0.5, lui), K + 0.9 * Math.max(0, w - 1) * (1 / (choi || 1)) * choi * 3]; };
    return { goc: (x) => (Math.atan2(v(x)[1], v(x)[0]) * 180) / Math.PI - 45, dai: (x) => Math.hypot(...v(x)) - L }; };
  const A = canh(0), B = canh(22);
  return nhipGoc(hinh.h ? "t" : "p", hinh, { tien, ma: A.goc, mb: B.goc, la: A.dai, lb: B.dai }, dur);
};
const DUR = 820, N = { vao: 2.2, ra: 1.6, choi: 0.35, t: [170, 390, 470, 730] };
export default {
  y: "Hai dấu áp ngọn vào nhau ở giữa như hai cánh cửa khép, đỉnh kéo ra hai bên trong khi ngọn còn dính nên cánh căng dài như kẹo kéo, rồi ngọn tuột ra bật về theo đỉnh",
  spec: spec(DUR, { ...keoRa(TRAI, 0, N, DUR), ...keoRa(PHAI, 30, N, DUR) }, { tron: true }),
  ve: veGoc([
    { ten: "p", hinh: PHAI, c: 2, to: "M16.3733 6.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.96 3.96-3.96 3.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147l-4.6667-4.6667Z" },
    { ten: "t", hinh: TRAI, to: "M9.04 6.6267c-.3907-.3907-1.024-.3907-1.4147 0l-4.6667 4.6667c-.3907.3907-.3907 1.024 0 1.4147l4.6667 4.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.96-3.96 3.96-3.96c.3907-.3907.3907-1.024 0-1.4147Z" },
  ]),
};
