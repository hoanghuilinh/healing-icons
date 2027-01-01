import { spec, net, mang } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { cach, mauDuong, yenDong } from "./chats.mjs";
import { doanMuc, doc, veDoan } from "./pen-writing.mjs";
const BUT = "M10.428 17C10.428 17 13.7627 16.136 15.2227 13.9933L20.6053 6.0987C21.3107 5.064 21.044 3.652 20.0093 2.9467C18.9747 2.2413 17.5627 2.508 16.8573 3.5427L11.4747 11.4373C10.0147 13.58 10.428 17 10.428 17Z";
const BUTF = "M9.864 17.8267C10.0307 17.9414 10.228 18 10.4267 18C10.5107 18 10.5947 17.9893 10.6774 17.968C10.8281 17.9293 14.3961 16.9813 16.0481 14.556L21.4308 6.6613C21.9228 5.94 22.1041 5.0706 21.9415 4.2133C21.7788 3.356 21.2922 2.612 20.5708 2.1213C19.8495 1.6293 18.9775 1.4506 18.1228 1.6106C17.2641 1.7733 16.5215 2.2599 16.0295 2.9813L10.6468 10.876C8.9935 13.3 9.4148 16.9653 9.4335 17.1213C9.4682 17.408 9.6255 17.6653 9.8628 17.828Z";
const BUTD = "M16.0312 2.9793C17.0479 1.488 19.0821 1.1042 20.5727 2.1203C22.0641 3.137 22.4479 5.1713 21.4317 6.6619L16.0492 14.5564C15.1705 15.8459 13.7812 16.6919 12.7078 17.2031C12.1574 17.4651 11.6579 17.654 11.2949 17.7779C11.1128 17.84 10.9637 17.8863 10.8578 17.9176C10.5205 18.0173 10.1693 18.034 9.8646 17.8261C9.5556 17.6155 9.4474 17.2883 9.4169 16.9351C9.4073 16.8251 9.3959 16.6692 9.3873 16.4771C9.37 16.0939 9.3635 15.5599 9.4064 14.9519C9.49 13.7659 9.7699 12.1634 10.6483 10.8742L16.0312 2.9793Z";
const MUI = [10.428, 17], YD = 21.6667, YN = 17, TRAI = 3, PHAI = 21, VIEN = mauDuong(BUT, 0.4);
/** Ngòi cọ qua cọ lại trên dòng dưới, mực loang ra hai phía tới đúng chỗ ngòi đã đi qua. x, y, r: ngòi so với chỗ nghỉ; co: [chạm giấy, nhấc]; con: dòng cũ chỉ còn mấy đơn vị khi ngòi chạm; den: đầu trái mọc nốt về chỗ [từ, tới]; khe: dòng ngắn né bút (mép tới mép). */
export const coQua = (dur, { x, y, r, co: [c0, c1], con = 2.4, den: [n0, n1], khe = 0.85, lui = 0.4, dau: D0 = 16 }) => {
  const X = doc(dur, x, MUI[0]), V = doc(dur, y, MUI[1]), R = doc(dur, r), op = yenDong(dur), em = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const A = [], B = [], K = Math.round(dur), x0 = X(c0);
  for (let t = 0; t <= K; t++) { const q = Math.min(c1, Math.max(c0, t)); A.push(Math.min(A[t - 1] ?? x0 - con / 2, X(q) + lui)); B.push(Math.max(B[t - 1] ?? x0 + con / 2, X(q) - lui)); }
  const a = (t) => { const i = Math.min(K, Math.round(t)); return t < c0 ? TRAI + (x0 - con / 2 - TRAI) * em(t, D0, c0) : A[i] + (TRAI - A[i]) * em(t, n0, n1); }, b = (t) => { const i = Math.min(K, Math.round(t)); return t < c0 ? PHAI + (x0 + con / 2 - PHAI) * em(t, D0, c0) : B[i] + (PHAI - B[i]) * em(t, c1, c1 + 90); };
  const vien = (t) => { const g = (R(t) * Math.PI) / 180, p = Math.cos(g), q = Math.sin(g); return VIEN.map(([u, v]) => [X(t) + (u - MUI[0]) * p - (v - MUI[1]) * q, V(t) + (u - MUI[0]) * q + (v - MUI[1]) * p]); };
  const n = Math.round(dur * 0.06), E = Array.from({ length: n + 1 }, (_, i) => { const W = vien((dur * i) / n); let e = 6.3333; while (i && i < n && e > TRAI + 0.6 && cach([e, YN], W) < 2 + khe) e -= 0.05; return e; });
  const F = E.map((_, i) => Math.min(...E.map((e, j) => e + 1.1 * Math.abs(i - j)))), ngan = (t) => { const u = Math.min(n - 1e-6, (t / dur) * n), i = Math.floor(u); return F[i] + (F[i + 1] - F[i]) * (u - i); };
  return { but: { ...khung(dur, MUI.join(" "), undefined, (t) => ({ tx: X(t) - MUI[0], ty: V(t) - MUI[1] })), r }, yen: { o: "12 12", op: op.yen }, dd: doanMuc(dur, YD, a, b, op.dong), dn: doanMuc(dur, YN, () => TRAI, ngan, op.dong) };
};
const muc = (c) => net("yen", "M3 17H6.3333", c) + net("yen", "M3 21.6667H21", c) + veDoan("dn", YN, c) + veDoan("dd", YD, c);
const DUR = 960;
export default {
  y: "Bút chọc xuống dòng dưới rồi cọ qua cọ lại mỗi lúc một rộng như tô đậm, đuôi bút gần như đứng yên còn ngòi quét như con lắc, mực loang dần ra hai phía thành dòng dài, xong bút nhấc về chỗ",
  spec: spec(DUR, coQua(DUR, {
    co: [165, 600], den: [600, 740],
    x: "70S .4, 165S 1.8, 255S -2.2, 360S 4.6, 475S -4.4, 600S 9.4, 800G -.3, 900G 0", y: "70S -.5, 165S 3.9, 600L 3.9, 690O 1.6, 810G -.15, 910G 0", r: "70S 5, 165S 0, 255S 15, 360S -16, 475S 23, 600S -32, 800G 3, 900G 0",
  }), { tron: true }),
  ve: {
    outline: muc(2) + net("but", BUT),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + muc(1) + net("but", BUT),
    fill: mang("but", BUTF) + muc(2),
    "fill-duo": mang("but", BUTD, 2, 'opacity=".4"') + muc(1),
  },
};
