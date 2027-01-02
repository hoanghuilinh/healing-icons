import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
// ===== shuffle: hai đường bắt chéo, mũi luôn ở bên phải, chỉ hai cái đuôi đổi chỗ. Mỗi đường là một nét vẽ theo nấc, mỗi khung hình hiện đúng một nấc. =====
const so = (n) => +n.toFixed(2), TREN = 6.3333, DUOI = 17.6667, C0 = 5.3333, C1 = 14.6667, T = 1.2587, TAY = 0.6336, X0 = 2.3333, X1 = 21.3333, NUA = 2.196;
const giua = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
/** Đường từ đuôi ở độ cao y0 tới mũi ở độ cao y1: ngang, góc bo, chéo, góc bo, ngang. Mỗi đoạn là 2 hoặc 4 điểm. */
const duong = (y0, y1) => {
  const L = Math.hypot(C1 - C0, y1 - y0), u = [(C1 - C0) / L, (y1 - y0) / L], P = [C0, y0], Q = [C1, y1], di = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k], n = [1, 0], k = T * (1 - TAY);
  const a = di(P, n, -T), b = di(P, u, T), c = di(Q, u, -T), d = di(Q, n, T);
  return [[[X0, y0], a], [a, di(P, n, -k), di(P, u, k), b], [b, c], [c, di(Q, u, -k), di(Q, n, k), d], [d, [X1, y1]]];
};
const tach = (D, k) => { if (D.length === 2) { const m = giua(...D, k); return [[D[0], m], [m, D[1]]]; } const [a, b, c, d] = D, x = giua(a, b, k), y = giua(b, c, k), z = giua(c, d, k), m = giua(x, y, k), n = giua(y, z, k), o = giua(m, n, k); return [[a, x, m, o], [o, n, z, d]]; };
/** Cắt dãy đoạn lấy phần có x từ u tới v. */
const cat = (S, u, v) => S.flatMap((D) => {
  if (D.at(-1)[0] <= u + 1e-6 || D[0][0] >= v - 1e-6) return [];
  const tim = (E, x) => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const k = (a + b) / 2; if (tach(E, k)[0].at(-1)[0] < x) a = k; else b = k; } return a; };
  if (D[0][0] < u) D = tach(D, tim(D, u))[1];
  if (D.at(-1)[0] > v) D = tach(D, tim(D, v))[0];
  return [D];
});
const le = (x) => +x.toFixed(1), viet = (S) => { const s = (V) => V.map((x) => `${le(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, ""); let q = S[0][0].map(le); return `M${s(q)}` + S.map(([, ...V]) => { const W = V.map((p) => p.map(le)), o = (V.length > 1 ? "c" : "l") + s(W.flatMap(([x, y]) => [x - q[0], y - q[1]])); q = W.at(-1); return o; }).join(""); };
/** Nấc [y0, đuôi chạy tới đâu (x), khe mở mấy phần]. an: khe phía trái chỉ hở sát nét trên (Fill Duo: nửa trái chui dưới nét đậm). */
const ve = ([y0, xt, g], y1, an) => { const S = duong(y0, y1), phan = g > 0.35 ? [[xt, 10 - NUA * (an ? 0.2 : g)], [Math.max(xt, 10 + NUA * g), X1]] : [[xt, X1]]; return phan.filter(([u, v]) => v - u > 0.05).map(([u, v]) => viet(cat(S, u, v))).join(""); };
/** Đầu mũi rời chỉ hiện trong lúc hình nghỉ (đã có sẵn đầu mũi) tắt: lấy đúng mốc tắt đầu tiên và mốc hiện cuối cùng của hình nghỉ. */
const bu = (op) => { const M = op.split(", ").map((x) => x.split("L ").map(Number)), i = M.findIndex((m) => m[1] === 0), j = M.findLastIndex((m) => m[1] === 0), a = M[i - 1][0] + 0.4, b = M[j][0]; return `0L 0, ${so(a)}L 0, ${so(a + 0.6)}L 1, ${so(b - 0.4)}L 1, ${so(b + 0.2)}L 0`; };
const lech = (p, q) => Math.max(Math.abs(p[0] - q[0]) * (Math.min(p[1], q[1]) > C1 ? 0 : 1), Math.abs(p[1] - q[1]), NUA * Math.abs(p[2] - q[2]));
/**
 * a: đường trên (đuôi nghỉ ở dưới), b: đường dưới (đuôi nghỉ ở trên, hở chỗ giao). Mỗi đường { chay: đuôi rút về phía mũi bao nhiêu (0 là hết cỡ), cao: đuôi dời về phía kia (0 nghỉ, 1 là ngang hàng với mũi), khe (chỉ b): khe khép bao nhiêu (1 là liền nét), x, r: cả đường dời, nghiêng }.
 */
export const traoBai = (dur, { a, b }, sai = 0.45, yen = 0.1) => {
  const f = (m) => (m ? doc("tx", m, dur) : () => 0), mot = (k, m, y0, y1, g0) => { const [C, O, K] = [m.chay, m.cao, m.khe].map(f); return gomNac(dur, (t) => [y0 + (y1 - y0) * O(t), X0 + C(t), g0 * (1 - K(t))], [y0, X0, g0], lech, k, sai, yen); };
  const A = mot("a", a, DUOI, TREN, 0), B = mot("b", b, TREN, DUOI, 1), up = (Z, u) => Object.fromEntries(Object.entries(Z.parts).map(([k, p]) => [k, { ...p, up: u }])), ca = (m, y) => ({ o: `12 ${y}`, ...(m.x ? { tx: m.x } : {}), ...(m.r ? { r: m.r } : {}) });
  return { a: A.nac, b: B.nac, spec: spec(dur, { A: ca(a, TREN), B: ca(b, DUOI), ma: { o: "12 12", up: "A", op: bu(A.parts.ay.op) }, mb: { o: "12 12", up: "B", op: bu(B.parts.by.op) }, ...up(A, "A"), ...up(B, "B") }, { tron: true }) };
};
const MA = "M18 2.6667 21.6667 6.3333 18 10", MB = "M18 21.3333 21.6667 17.6667 18 14";
const NA = "M2.3333 17.6667h1.7413c.7973 0 1.552-.356 2.0587-.972l7.7333-9.3907c.5067-.6147 1.2613-.972 2.0587-.972h5.408", NB = ["M12.196 14.6667l1.6707 2.028c.5067.6147 1.2613.972 2.0587.972h5.408", "M2.3333 6.3333h1.7413c.7973 0 1.552.356 2.0587.972l1.6707 2.028"];
const TO = {
  a: "M15.9253 7.3333h3.328l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147l-3.6667-3.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96h-3.328c-1.1 0-2.132.4867-2.8307 1.336l-7.7333 9.3907c-.3173.3853-.7867.6067-1.2867.6067H2.3333c-.552 0-1 .448-1 1s.448 1 1 1h1.7413c1.1 0 2.132-.4867 2.8307-1.336l7.7333-9.3907c.3173-.3853.7867-.6067 1.2867-.6067Z",
  b: ["M18.7067 13.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96h-3.328c-.5 0-.9693-.2213-1.2867-.6067l-1.6707-2.028c-.352-.4267-.9813-.4867-1.408-.1373-.4267.352-.488.9813-.1373 1.408l1.6707 2.028c.6987.8493 1.7307 1.336 2.8307 1.336h3.328l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147l-3.6667-3.6667Z", "M2.3333 7.3333h1.7413c.5 0 .9693.2213 1.2867.6067l1.6707 2.028c.1973.24.484.364.7733.364.224 0 .448-.0747.6347-.228.4267-.352.488-.9813.1373-1.408l-1.6707-2.028c-.6987-.8493-1.7307-1.336-2.8307-1.336H2.3333c-.552 0-1 .448-1 1s.448 1 1 1Z"],
  duo: "M10.6429 11.2064 6.9053 6.668C6.2067 5.819 5.1747 5.332 4.0747 5.332H2.3333C1.7813 5.332 1.3333 5.7799 1.3333 6.332 1.3333 6.8842 1.7813 7.332 2.3333 7.332H4.0733C4.5733 7.332 5.0427 7.5533 5.36 7.9388L9.2467 12.6582 10.6429 11.2064Z",
};
export const veTrao = ({ a, b }) => {
  const da = (c) => netNac(a, "a", (k) => ve(k, TREN), c) + net("ma", MA, c, AN), db = (c, an) => netNac(b, "b", (k) => ve(k, DUOI, an), c) + net("mb", MB, c, AN), nen = (c) => [MB, ...NB].map((d) => net("by", d, c)).join("") + db(c) + net("ay", MA) + net("ay", NA) + da(1);
  return { outline: nen(2), "outline-duo": nen(1), fill: TO.b.map((d) => mang("by", d, 2)).join("") + db(2) + mang("ay", TO.a) + da(1), "fill-duo": mo(0.4, mang("by", TO.duo, 2), mang("by", TO.b[0], 2), db(2, 1)) + mang("ay", TO.a) + da(1) };
};
const B = traoBai(950, {
  a: { cao: "200L 0, 350S 1, 550L 1, 566.667L 0", chay: "450L 0, 550S 13.4, 566.667L 13.4, 683.333O 0", x: "116.667S -.9, 183.333L -.9, 350S .9, 450L .9, 550S 1.2, 583.333L 1.2, 700S -.8, 850S 0" },
  b: { chay: "116.667L 0, 250S 13.4, 283.333L 13.4, 400O 0", cao: "266.667L 0, 283.333L 1, 500L 1, 616.667S -.06, 683.333L -.06, 800S 0", khe: "266.667L 0, 283.333L 1, 533.333L 1, 600S -.25, 683.333L -.25, 800S 0", x: "116.667S -.9, 133.333L -.9, 250S 1.2, 283.333L 1.2, 400S -.7, 483.333L -.7, 616.667S .9, 783.333S -.3, 900S 0" },
});
export default {
  y: "Trộn bài: đường dưới rút đuôi tuột ra khỏi chỗ bắt chéo, đường trên vung đuôi lên, hai đường duỗi thành hai vạch song song, rồi hai đuôi đổi chỗ vặn chéo phắt lại, mũi nẩy lệch nhịp",
  spec: B.spec, ve: veTrao(B),
};
