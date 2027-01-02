import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { chamHang } from "./divider-x.mjs";
const so = (n) => +n.toFixed(2), F = 50 / 3, RAD = Math.PI / 180;
/** Ghi hàm theo khung 60 Hz, bỏ mốc nằm trên đường thẳng giữa hai mốc bên cạnh. */
export const ghiGon = (f, dur, sai = 0.015) => {
  const n = Math.round(dur / F), V = Array.from({ length: n + 1 }, (_, i) => so(f(i * F))), G = [0];
  for (let i = 0; i < n; ) { let j = i + 1; while (j < n && Array.from({ length: j - i }, (_, q) => i + 1 + q).every((q) => Math.abs(V[q] - (V[i] + ((V[j + 1] - V[i]) * (q - i)) / (j + 1 - i))) <= sai)) j++; G.push(j); i = j; }
  return G.map((i) => `${+(i * F).toFixed(3)}L ${V[i]}`).join(", ");
};
/** Đàn xếp: w là mỗi vách bóp vào bao nhiêu (âm là kéo ra), xoe: độ hai vách ngả ra ngoài ở ngọn, root: kênh cả cây đàn, nhay: ba dãy mốc ty của chấm trái, giữa, phải. Chấm tự dẹt và chia đều khe theo khoảng giữa hai vách. Mốc đếm bằng khung 60 Hz. */
export const danXep = (dur, { w, xoe, root, nhay = [] }) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, k60(m)])), W = doc("tx", k60(w), dur), X = doc("r", k60(xoe), dur), N = nhay.map((m) => doc("ty", k60(m), dur));
  const am = (m) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${-v + 0}`);
  // nửa lòng đàn ở cao độ của chấm; lúc mở ra chấm đi trễ hai khung
  const h = (t) => 7.3333 - W(t) + 8.3333 * Math.sin(X(t) * RAD), e = (t) => Math.min(h(t), h(Math.max(0, t - 2 * F))), co = (t) => { const q = e(t) - 7.3333; return q < 0 ? 1 + 0.1 * q : 1 + 0.11 * Math.min(q, 2); };
  const x = (t) => (e(t) + co(t)) / 2 - 4.16665, vong = (t) => -Math.max(0, X(t)) * 0.13;
  const sx = ghiGon(co, dur, 0.006), sy = ghiGon((t) => (e(t) < 7.3333 ? 2 - co(t) : co(t)), dur, 0.006), ty = (i) => ghiGon((t) => vong(t) * (i === 1 ? 1.5 : 0.7) + (N[i]?.(t) ?? 0), dur);
  return spec(dur, {
    ...(root ? { root: { o: "12 12", ...k(root) } } : {}), a: { o: "3.6667 20.3333", tx: k60(w), r: k60(am(xoe)) }, b: { o: "20.3333 20.3333", tx: k60(am(w)), r: k60(xoe) },
    c1: { o: "7.8333 12", tx: ghiGon((t) => -x(t), dur), ty: ty(0), sx, sy }, c2: { o: "12 12", ty: ty(1), sx, sy }, c3: { o: "16.1667 12", tx: ghiGon(x, dur), ty: ty(2), sx, sy },
  });
};
// Vách là mảng kèm điểm phụ diện tích 0 để khung bao rộng hơn, vách nghiêng không răng cưa.
const vach = (x) => `M${+(x - 1).toFixed(4)} 3.6667a1 1 0 0 1 2 0V20.3333a1 1 0 0 1-2 0ZM${+(x - 4).toFixed(4)} 0h0ZM${+(x + 4).toFixed(4)} 24h0Z`;
const hai = (c) => mang("a", vach(3.6667), c) + mang("b", vach(20.3333), c), cham = (c) => ["c1", "c2", "c3"].map((n, i) => chamHang(n, [7.8333, 12, 16.1667][i], 12, c)).join("");
export const veDan = { outline: cham(1) + hai(2), "outline-duo": cham(1) + hai(1), fill: cham(1) + hai(2), "fill-duo": mo(0.4, cham(2)) + hai(1) };
export default {
  y: "Đàn xếp: hai vách hé ra rồi bóp mạnh vào làm ba chấm dồn sát và dẹt, rồi kéo banh ra xoè ngọn như quạt, ba chấm phồng lên toả thành vòng cung, khép nhẹ một cái rồi yên",
  spec: danXep(950, { w: "6S -.9, 17S 3.4, 18L 3.4, 30S -.1, 33L -.1, 43S 1, 52S 0", xoe: "18L 0, 30S 7.5, 33L 7.5, 43S -1.5, 52S 0" }),
  ve: veDan,
};
