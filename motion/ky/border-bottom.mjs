import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Dùng chung cho họ border-*: lưới chấm 5 x 5 (bước 4,1667, chấm bán kính 1) và vạch viền =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Năm toạ độ của lưới, 0 là trái hoặc trên. */
export const CO = [3.6667, 7.8333, 12, 16.1667, 20.3333];
/** Chấm của hình: bo(c, r) trả true là ô không có chấm (chỗ của vạch). Lưới gốc chỉ có chấm khi cột hoặc hàng chẵn cả hai, hoặc nằm trên viền, trục giữa. Trả [{ n: tên bộ phận, c: cột, r: hàng, x, y }]. */
export const luoi = (bo = () => false) => CO.flatMap((x, c) => CO.map((y, r) => ({ n: `c${c}${r}`, c, r, x, y }))).filter(({ c, r }) => (c % 2 === 0 || r % 2 === 0) && !bo(c, r));
const tron = ({ x, y }) => `M${s(x - 1)} ${s(y)}a1 1 0 1 1 2 0a1 1 0 1 1-2 0Z`;
/** Vẽ 4 style. vach(c), nen: hàm và chuỗi vẽ vạch, nền nhạt Outline Duo; nhom: [[bộ phận, [các chấm]], ...], các chấm chung một bộ phận thành một đường; an: nhóm chấm chỉ hiện lúc động. Vạch luôn nằm trên chấm. */
export const veVien = ({ vach, nen, nhom, an = [] }) => {
  const cham = (c) => [...nhom.map((g) => [g, ""]), ...an.map((g) => [g, AN])].map(([[p, d], x]) => mang(p, d.map(tron).join(""), c, x)).join(""), net1 = cham(1) + vach(2);
  return { outline: net1, "outline-duo": mo(0.3, nen) + cham(1) + vach(1), fill: net1, "fill-duo": mo(0.4, cham(2)) + vach(1) };
};
/** Nhân mọi giá trị trong dãy mốc với k, dời mốc muộn đi tre ms. */
export const nhan = (m, k, tre = 0) => (tre ? `${tre}L 0, ` : "") + m.replace(/([\d.]+)([OGFPSL]) (-?[\d.]+)/g, (_, t, e, v) => `${+(+t + tre).toFixed(1)}${e} ${+(v * k).toFixed(3) + 0}`);
// ===== border-bottom: sàn nhún =====
const S = luoi((c, r) => r === 4), GIUA = [2, 1, 0, 1, 2];
// Hai đầu sàn lún e, giữa lún m. Nền nhạt: mép trên tụt theo hàng chấm trên cùng (giữa g, kề giữa k, hai bên b), mép dưới theo sàn.
const san = ([m, e]) => (m || e ? `M3.67 ${s(20.3333 + e)}Q12 ${s(20.3333 + 2 * m - e)} 20.33 ${s(20.3333 + e)}` : "M3.6667 20.3333H20.3333");
const nen = ([m, e, g, k, b]) => { const c = Math.max(Math.min(b, k, g) - 0.6, Math.min(Math.max(b, k, g) + 0.6, (8 * k - b - 4 * g) / 3)), y = (v) => s(3.3333 + v); return `M3.33 ${y(b)}C6.5 ${y(c)} 9 ${y(g)} 12 ${y(g)}S17.5 ${y(c)} 20.67 ${y(b)}V${s(20.6667 + e)}Q12 ${s(20.6667 + 2 * m - e)} 3.33 ${s(20.6667 + e)}Z`; };
/** roi(cột cách giữa 0..2, hàng 0..3): dãy mốc ty của một chấm; m, e: mốc sàn lún ở giữa, ở hai đầu; tho: nấc đổi dáng thô gấp mấy lần. */
export const sanNhun = (dur, roi, m, e, tho = 1) => {
  const [M, E, G, K, B] = [m, e, roi(0, 0), roi(1, 0), roi(2, 0)].map((k) => doc("tx", k, dur)), P = dangNe(dur, "v", giuNac(dur, (t) => [M(t), E(t)], [0.3 * tho, 0.3 * tho]), [0.01, 0.01]), N = dangNe(dur, "n", giuNac(dur, (t) => [M(t), E(t), G(t), K(t), B(t)], [0.7, 0.7, 0.9, 0.9, 0.9].map((n) => n * tho)), [0.01, 0.01, 0.01, 0.01, 0.01]);
  return {
    spec: spec(dur, { ...P.bp, ...N.bp, ...Object.fromEntries(S.map((o) => [o.n, { o: `${o.x} ${o.y}`, ty: roi(GIUA[o.c], o.r) }])) }, { tron: true }),
    ve: veVien({ vach: (c) => lopDang(P, san, "net", c), nen: lopDang(N, nen, "mang", 2), nhom: S.map((o) => [o.n, [o]]) }),
  };
};
export default {
  y: "Sàn nhún: lưới chấm nhấc nhẹ lên rồi rơi, cột giữa rơi trước, hai bên rơi theo, các hàng dồn sát lại thành đống trên sàn, sàn võng trũng xuống đỡ, rồi bật lên hất cả lưới tung trở lại, giãn ra và yên",
  ...sanNhun(900, (c, r) => {
    const t = c * 26, k = 3 - r;
    return `${130 + t * 0.4}S -.9, ${150 + t}L -.9, ${318 + t}F ${1.5 + k * 1.05}, ${392 + t * 0.6}O ${[3.7, 3.2, 2.5][c] + k * 1.2}, ${440 + t * 0.3}L ${[3.7, 3.2, 2.5][c] + k * 1.2}, 622G ${-0.95 - k * 0.3}, 770S .25, 860S 0`;
  }, "312L 0, 392O 2.45, 445L 2.45, 590G -.85, 730S .3, 840S 0", "358L 0, 430O 1.25, 455L 1.2, 595G -.5, 730S .15, 840S 0"),
};
