import { spec, track } from "./_dung.mjs";
import { tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { chamDi, noiDay, veMang } from "./connected-dots-2.mjs";
const L = [6, 12], T = [16.6667, 6], D = [16.6667, 18], LD = [5.6667, 12], TD = [17, 6], DD = [17, 18], TOI = 14;
const DT = [[8.6141, 10.5295], [14.0529, 7.4701]], DD2 = [[8.6141, 13.4705], [14.0529, 16.5299]];
const dl = Math.hypot(T[0] - L[0], T[1] - L[1]), U = [(T[0] - L[0]) / dl, (D[1] - L[1]) / dl];
/** Chấm nguồn thúc dọc từng dây. nguon: mốc [lúc, đường cong, dọc theo dây trên, dọc theo dây dưới]; tren, duoi: quãng chấm nhận bị đẩy ra dọc dây của nó; keo: [trên, dưới] chấm kia bị dây lôi dọc trục y. */
export const thuc = (dur, { nguon, tren, duoi, keoT = "10L 0", keoD = "10L 0" }) => {
  const m = (f) => track("tx", nguon.map((n) => `${n[0]}${n[1]} ${f(n[2], n[3]).toFixed(4)}`).join(", "), dur), X = m((a, b) => (a + b) * U[0]), Y = m((a, b) => (b - a) * U[1]);
  const [A, B, KA, KB] = [tren, duoi, keoT, keoD].map((s) => track("tx", s, dur));
  const di = (c, f) => (t) => { const [x, y] = f(t); return [c[0] + x, c[1] + y]; }, fl = (t) => [tai(X, t), tai(Y, t)], ft = (t) => [tai(A, t) * U[0], -tai(A, t) * U[1] + tai(KA, t)], fd = (t) => [tai(B, t) * U[0], tai(B, t) * U[1] + tai(KB, t)];
  const [l, a, b] = [di(L, fl), di(T, ft), di(D, fd)];
  return { C: [l, a, b], bp: {
    yen: { o: "12 12", op: yenDong(dur).yen },
    nguon: chamDi(dur, L, l), tren: chamDi(dur, T, a), duoi: chamDi(dur, D, b),
    dt: noiDay(dur, l, a, ...DT, TOI), dd: noiDay(dur, l, b, ...DD2, TOI),
  } };
};
const DUR = 860;
export default {
  y: "Chấm nguồn lùi lấy đà rồi thúc chéo lên theo dây trên, chấm trên bị đẩy văng ra, nó đổi hướng thúc chéo xuống theo dây dưới, chấm dưới văng ra, rồi cả ba lần lượt trôi về chỗ",
  spec: spec(DUR, thuc(DUR, {
    nguon: [[125, "O", -1.7, 0], [145, "L", -1.7, 0], [240, "F", 2.5, 0], [270, "L", 2.5, 0], [365, "S", 0, -1.1], [450, "F", 0, 2.5], [485, "L", 0, 2.5], [665, "G", -0.15, -0.15], [780, "G", 0, 0]],
    tren: "125O -.5, 145L -.5, 205L -.5, 335O 3.5, 385L 3.5, 600G -.35, 730G 0",
    duoi: "145L 0, 240S -.4, 415L -.4, 545O 3.5, 590L 3.5, 740G -.3, 840G 0",
  }).bp, { tron: true }),
  ve: veMang({ cham: [["nguon", L], ["tren", T], ["duoi", D]], r: 3, chamD: [["nguon", LD], ["tren", TD], ["duoi", DD]], rd: 3.6667, day: [["dt", ...DT], ["dd", ...DD2]], toi: TOI }),
};
