import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Ná cao su: hai đầu vạch buộc ở hai góc, góc trên trái là chỗ tay kéo; buông thì dây bật vào bắn lưới chấm đi chéo =====
const C = luoi((c, r) => c === 0 || r === 0), s = (n) => +n.toFixed(2), phan = (c) => 0.68 + 0.08 * c;
/** keo: mốc góc dây chạy chéo vào trong (âm là kéo ra ngoài); ban(h): mốc chấm văng chéo, h là hạng cách góc 0 tới 5; tho: nấc đổi dáng nền thô gấp mấy lần. */
export const na = (dur, keo, ban, tho = 1) => {
  const K0 = doc("tx", keo, dur), K = (t) => { const k = K0(t), n = Math.abs(k) > 2.2 ? 0.65 : 0.4; return Math.abs(k) > 1 ? Math.round(k / n) * n : k; /* lúc chạy nhanh nấc thô, lượt đi lượt về dùng chung dáng */ }, [D1, D2] = [2.7, 5].map((h) => doc("tx", ban(h), dur)), D = (t) => Math.max(D1(t), D2(t)), P = dangNe(dur, "v", giuNac(dur, (t) => [K(t)], [0.25]), [0.01]), N = dangNe(dur, "n", giuNac(dur, (t) => [K(t), D(t)], [0.5 * tho, 0.5 * tho]), [0.01, 0.01]);
  const vach = ([k]) => `M20.3333 3.6667L${s(3.6667 + k)} ${s(3.6667 + k)}L3.6667 20.3333`;
  const nen = ([k, d]) => (k || d ? `M20.67 3.33L${s(3.33 + k)} ${s(3.33 + k)}L3.33 20.67L${s(7.5 + 0.76 * d)} ${s(20.67 + d)}L${s(20.67 + d)} ${s(20.67 + d)}L${s(20.67 + d)} ${s(7.5 + 0.76 * d)}Z` : "M20.6667 3.3333H3.3333V20.6667H20.6667Z");
  return {
    spec: spec(dur, { ...P.bp, ...N.bp, ...Object.fromEntries(C.map((o) => { const m = ban(o.c + o.r - 3); return [o.n, { o: `${o.x} ${o.y}`, tx: nhan(m, phan(o.c)), ty: nhan(m, phan(o.r)) }]; })) }, { tron: true }),
    ve: veVien({ vach: (c) => lopDang(P, vach, "net", c), nen: lopDang(N, nen, "mang", 2), nhom: C.map((o) => [o.n, [o]]) }),
  };
};
export default {
  y: "Ná cao su: hai đầu dây buộc ở hai góc, góc trên trái bị kéo nhọn thêm ra ngoài, rồi buông, dây bật phắt chéo vào giữa bắn lưới chấm văng về góc dưới phải, chấm sát dây đi trước, rồi dây và chấm cùng co về, rung một nhịp và vuông góc lại",
  ...na(860, "130S -1.5, 155L -1.5, 275S 5.2, 315L 5.2, 480G -1.1, 610S .4, 740S 0", (h) => { const t = h * 8; return `${201 + t}L 0, ${281 + t}S 2.5, ${338 + t}L 2.5, ${530 + t}G -.6, ${660 + t}S .2, ${775 + t}S 0`; }),
};
