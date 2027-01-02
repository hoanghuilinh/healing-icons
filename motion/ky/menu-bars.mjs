import { spec, net, mang } from "./_dung.mjs";
import { veVach, so } from "./menu.mjs";
// ===== Ba hàng, mỗi hàng một thanh bắn bi và một viên bi =====
// Hàng giữa quay ngược chiều: số nào cũng viết cho hàng bi nằm bên phải, dương là ra ngoài.
const HANG = [[5, 1], [12, -1], [19, 1]], x = (v, h) => so(h > 0 ? v : 24 - v);
const nguoc = (s) => s.replace(/ (-?)(\d*\.?\d+)(?=,|$)/g, (_, d, n) => ` ${d || !+n ? "" : "-"}${n}`);
/** Mốc đầu thanh đổi ra mốc co giãn của khúc giữa (dài 14): chỉ co theo chiều dài, hai đầu tròn không co. */
const co = (s) => s.replace(/ (-?\d*\.?\d+)(?=,|$)/g, (_, v) => ` ${+(1 + v / 14).toFixed(4)}`);
/** Đầu tròn của thanh ở x = a, quay về phía `k`: nửa đĩa giáp khúc giữa, thêm một chốt hẹp cắm vào trong để không hở mối nối mà mép cũng không chồng sậm. */
const dauTron = (a, y, h, k) => { const c = (v) => x(a - k * v, h), f = k * h > 0 ? 1 : 0; return `M${c(0.15)} ${y - 1}H${x(a, h)}A1 1 0 0 ${f} ${x(a, h)} ${y + 1}H${c(0.15)}V${so(y + 0.6)}H${c(1.4)}V${so(y - 0.6)}H${c(0.15)}Z`; };
/** hang: ba hàng { dau, bi, than }: dau là mốc đầu thanh thò ra thụt vào, bi là mốc viên bi, than (không bắt buộc) là mốc dời cả thanh. */
export const banBi = (dur, hang) => {
  const B = hang.map(({ dau, bi, than }, i) => {
    const [y, h] = HANG[i], n = "abc"[i], tx = (m) => ({ tx: h > 0 ? m : nguoc(m) }), up = than ? { up: "g" + n } : {}, ve = (a, b) => `M${x(a, h)} ${y}H${x(b, h)}`;
    return {
      bp: { ["g" + n]: { o: `12 ${y}`, ...(than ? tx(than) : {}) }, ["t" + n]: { o: `${x(2.3333, h)} ${y}`, ...up, sx: co(dau) }, ["d" + n]: { o: `${x(16, h)} ${y}`, ...up, ...tx(dau) }, ["b" + n]: { o: `${x(21, h)} ${y}`, ...tx(bi) } },
      ve: [(c) => mang("g" + n, dauTron(2.3333, y, h, -1), c) + mang("t" + n, `M${x(2.3333, h)} ${y - 1}H${x(16.3333, h)}V${y + 1}H${x(2.3333, h)}Z`, c) + mang("d" + n, dauTron(16.3333, y, h, 1), c), (c) => net("b" + n, ve(20.3333, 21.6667), c)],
    };
  });
  return { spec: spec(dur, Object.assign({}, ...B.map((b) => b.bp)), { tron: true }), ve: veVach(B.flatMap((b) => b.ve), [1, 3, 5], [1, 3, 5]) };
};
/** Một hàng trễ `t` ms. Thanh chạm bi thì hai bên chạy cùng mốc, khe giữ 0,7, rồi thanh dừng và bi bay tiếp. */
const hang = (t) => { const k = (n) => n + t; return {
  dau: `${t}L 0, ${k(100)}S .7, ${k(290)}S -7, ${k(365)}L -7, ${k(405)}S -5.5, ${k(505)}F .7, ${k(600)}S -.5, ${k(720)}S 0`,
  bi: `${t}L 0, ${k(115)}S .8, ${k(315)}S -6.8, ${k(405)}L -6.8, ${k(505)}F -.6, ${k(570)}O .85, ${k(600)}L .85, ${k(740)}S 0`,
}; };
export default {
  y: "Ba máy bắn bi: thanh dài rụt lại hút viên bi lăn theo vào trong, khựng lấy hơi, rồi đầu thanh phóng ra thúc viên bi vọt về mép, hàng giữa quay ngược chiều bắn sau một nhịp",
  ...banBi(880, [hang(0), hang(100), hang(40)]),
};
