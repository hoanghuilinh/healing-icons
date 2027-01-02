import { spec, net, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { CO, luoi, nhan, veVien } from "./border-bottom.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { quayVot } from "./subscription.mjs";
// ===== Mũi khâu: vạch là sợi chỉ dài hai cạnh, chạy trọn một vòng quanh ô qua các lỗ kim là chấm =====
// Chỗ trên đường tính từ góc trên phải, theo chiều kim đồng hồ: 0 trên phải, C dưới phải, 2C dưới trái, 3C trên trái, 4C trên phải.
const C = 16.6667, L = 2 * C, [A, B] = [CO[0], CO[4]];
const R = luoi((c, r) => c === 4 || r === 4), vien = ({ c, r }) => c === 0 || r === 0, cho = ({ c, r, x, y }) => (c === 4 ? y - A : r === 4 ? C + B - x : c === 0 ? 2 * C + B - y : 3 * C + x - A);
// Chấm nằm dưới sợi chỉ lúc nghỉ, lộ ra khi chỉ chạy qua.
const LO = [0, 1, 2, 3, 4].map((r) => [4, r]).concat([3, 2, 1, 0].map((c) => [c, 4])).map(([c, r]) => ({ n: `k${c}${r}`, c, r, x: CO[c], y: CO[r] }));
/** chay: mốc đuôi sợi chỉ dọc đường (4C là về đúng chỗ); du: đầu sợi được lao quá góc dưới trái bao nhiêu; nay: chấm nẩy to bao nhiêu khi chỉ tuột qua; vang: lỗ kim văng ra ngoài ô bao nhiêu lúc nẩy; thu: mốc dồn vào tâm của bốn chấm ruột. */
export const khau = (dur, chay, { du = 4, nay = 1.22, vang = 0, thu }) => {
  const S = doc("tx", chay, dur), T = Array.from({ length: dur * 2 + 1 }, (_, i) => i / 2), luc = (p) => T.find((t) => S(t) >= p), DOAN = [[0, 2 * C], [2 * C, 4 * C], [4 * C, 6 * C + du]], V = ["va", "vb", "vc"], bp = {};
  const DUONG = [`M${B} ${A}V${B}H${A}`, `M${A} ${B}V${A}H${B}`, `M${B} ${A}V${B}H${A - du}`], HET = dur - 6;
  DOAN.forEach(([a, b], i) => {
    const l = b - a, d = (t) => { const u = S(t), v = u + L; /* đuôi chờ ở góc trên phải lúc đầu sợi rụt lại hay lao quá tay, nên sợi chùng, sợi căng */ return v < b - 1e-6 ? Math.min(1, (b - v) / l) : -Math.min(1, Math.max(0, (u - a) / l)); };
    const vao = i ? luc(a - L + 0.02) : 8, ra = i === 2 ? HET : luc(b - 0.02), { d: D } = nhe({ v: khung(dur, "12 12", undefined, (t) => ({ d: d(t) / 1.01 }), [vao, ra]) }).v;
    bp[V[i]] = { o: "12 12", d: D, op: `0L 0, ${vao}L 0, ${vao + 0.6}L 1, ${ra}L 1, ${ra + 0.6}L 0` };
  });
  bp.v0 = { o: "12 12", op: `0L 1, 8L 1, 8.6L 0, ${HET}L 0, ${HET + 0.6}L 1` };
  // Chấm thu nhỏ lúc nằm dưới chỉ, kẻo mép chấm lộ ra thành chuỗi hạt; chỉ tuột qua thì bật ra.
  const bat = (p) => { const phu = luc(Math.max(0, p - L + 1.1)), t = luc(p + 1); return `${phu > 1 ? `${phu}L 1, ${phu + 12}L .8` : "0L .8"}, ${t}L .8, ${t + 80}O ${nay}, ${t + 210}S .95, ${t + 290}S 1`; };
  const ra_ = (o) => { if (!vang) return {}; const t = luc(cho(o) + 1.1), h = (k) => (k === 4) - (k === 0), m = (k) => (k ? nhan(`${t}L 0, ${t + 65}O 1, ${t + 185}S 0`, k * vang) : ""); return { ...(h(o.c) ? { tx: m(h(o.c)) } : {}), ...(h(o.r) ? { ty: m(h(o.r)) } : {}) }; };
  for (const o of R) if (vien(o)) bp[o.n] = { o: `${o.x} ${o.y}`, s: bat(cho(o)), ...ra_(o) };
  // Lỗ dưới chỉ: bật lên sau khi chỉ đã trùm, tắt khi đầu chỉ vòng lại trùm lần hai.
  for (const o of LO) { const p = cho(o), a = luc(Math.max(0.05, p - L + 2.5)), b = luc(4 * C + p - L + 1.5); bp[o.n] = { o: `${o.x} ${o.y}`, op: `0L 0, ${a}L 0, ${a + 0.6}L 1, ${b}L 1, ${b + 0.6}L 0`, s: bat(p), ...ra_(o) }; }
  for (const o of R) if (!vien(o) && thu) bp[o.n] = { o: `${o.x} ${o.y}`, ...(o.c !== 2 ? { tx: nhan(thu, 2 - o.c) } : {}), ...(o.r !== 2 ? { ty: nhan(thu, 2 - o.r) } : {}) };
  return {
    spec: spec(dur, bp, { tron: true }),
    ve: veVien({
      vach: (c) => net("v0", "M3.6667 20.3333H20.3333V3.6667", c) + V.map((p, i) => net(p, DUONG[i], c, AN)).join(""),
      nen: '<path data-color="color-2" style="fill:var(--hi-c2,currentColor)" d="M20.6667 3.3333H3.3333V20.6667H20.6667Z"/>',
      nhom: R.map((o) => [o.n, [o]]), an: LO.map((o) => [o.n, [o]]),
    }),
  };
};
export default {
  y: "Mũi khâu: vạch là sợi chỉ, đầu chỉ rụt lại một chút rồi cả sợi luồn xuôi cạnh phải, quặt góc ra cạnh đáy, chạy tiếp trọn một vòng qua từng lỗ kim quanh ô, lỗ nào chỉ vừa tuột khỏi thì nẩy lên, về tới nơi kéo căng quá tay làm các chấm ruột rúm vào giữa rồi nới về",
  ...khau(1000, `120S -1.6, 145L -1.6, ${quayVot(145, -1.6, 655, 69, 0.2, 0.4)}, 700L 69, 850S 66.2, 930S 66.6667`, { thu: "590L 0, 680O 1.1, 715L 1.1, 850S -.25, 940S 0" }),
};
