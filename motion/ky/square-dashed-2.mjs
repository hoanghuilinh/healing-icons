import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
import { gopHinh } from "./square-dots.mjs";
import { nhan } from "./grid-empty-obj-bottom-left.mjs";
// Bốn cọc c0 (trên trái), c1, c2, c3 theo chiều kim đồng hồ; bốn khúc dây d0 (cạnh trên), d1 (phải), d2 (dưới), d3 (trái).
const so = (v) => +v.toFixed(3), B = 8.3333, xoay = (k, x, y) => [[x, y], [-y, x], [-x, -y], [y, -x]][k], diem = (k, x, y) => xoay(k, x, y).map((v) => so(v + 12)).join(" ");
const truc = (k, doc, ra) => { const [a, b] = xoay(k, 1, 0), [c, d] = xoay(k, 0, -1); return { tx: a ? doc && nhan(a, doc) : ra && nhan(c, ra), ty: b ? doc && nhan(b, doc) : ra && nhan(d, ra) }; };
/** coc[k]: { tx, ty, r }; day[k]: { doc (dọc cạnh, chiều kim đồng hồ), ra (ra ngoài), r, h (mỗi đầu dài thêm), vong (bụng dây võng vào lòng) }. Dây đổi dài và độ võng bằng nấc vẽ sẵn nên nét luôn dày 2. Mốc đếm bằng khung 60 Hz. */
export const hangRao = (dur, { coc, day, nen, root }, sai = 0.3, yen = 0.1) => {
  const bp = {}, NAC = [], K = (o) => gon(Object.fromEntries(Object.entries(o).map(([n, m]) => [n, m && k60(m)])));
  coc.forEach((m, k) => { bp[`c${k}`] = { o: diem(k, -B, -B), ...K(m) }; });
  day.forEach((m, k) => {
    const H = doc("tx", k60(m.h), dur), V = doc("tx", k60(m.vong), dur), Z = gomNac(dur, (t) => [H(t), V(t)], [0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), `d${k}`, sai, yen);
    NAC[k] = Z.nac; bp[`d${k}`] = { o: diem(k, 0, -B), ...K({ ...truc(k, m.doc, m.ra), r: m.r }) };
    for (const [n, p] of Object.entries(Z.parts)) bp[n] = gon({ ...p, up: `d${k}` });
  });
  const COC = [0, 1, 2, 3].map((k) => { const P = ["M6.3333 3.6667H5C4.2636 3.6667 3.6667 4.2636 3.6667 5V6.3333", "M17.6667 3.6667H19C19.7364 3.6667 20.3333 4.2636 20.3333 5V6.3333", "M17.6667 20.3333H19C19.7364 20.3333 20.3333 19.7364 20.3333 19V17.6667", "M6.3333 20.3333H5C4.2636 20.3333 3.6667 19.7364 3.6667 19V17.6667"]; return P[k]; });
  // Dây ngắn thì chỉ võng tới 0,42 nửa chiều dài, quá nữa là gãy thành chữ V.
  const day1 = (k, [h, v0]) => { const l = 1.6667 + h, v = Math.max(-0.42 * l, Math.min(0.42 * l, v0)); return `M${diem(k, -l, -B)}${Math.abs(v) < 0.02 ? "L" : `Q${diem(k, 0, -B + 2 * v)} `}${diem(k, l, -B)}`; };
  const veCoc = (c) => gopHinh(net, c, COC.map((d, k) => [`c${k}`, d])), veDay = (c) => gopHinh(net, c, NAC.flatMap((N, k) => [[`d${k}y`, day1(k, [0, 0])], ...N.map((v, i) => [`d${k}${i}`, day1(k, v), 1])]));
  const NEN = mang("nen", "M5 3.6667H19a1.3333 1.3333 0 0 1 1.3333 1.3333V19a1.3333 1.3333 0 0 1-1.3333 1.3333H5a1.3333 1.3333 0 0 1-1.3333-1.3333V5a1.3333 1.3333 0 0 1 1.3333-1.3333Z", 2, 'opacity=".3"');
  return {
    spec: spec(dur, { ...(root ? { root: { o: "12 12", ...K(root) } } : {}), nen: { o: "12 12", ...K(nen) }, ...bp }, { tron: true }),
    ve: { outline: veCoc(1) + veDay(2), "outline-duo": NEN + veCoc(1) + veDay(1), fill: veCoc(1) + veDay(2), "fill-duo": mo(0.4, veCoc(2)) + veDay(1) },
  };
};
// Giờ bốn cọc cắm xuống: một cái, khựng, rồi ba cái dồn.
const CAM = [25, 32, 34, 36], HUONG = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const coc = CAM.map((t, k) => {
  const ra = (d) => nhan(d, `5S -.7, 14S 1.95, ${t - 5}L 1.95, ${t - 3}S 2.1, ${t}F -.9, ${t + 7}S .15, ${t + 12}S 0`), e = k % 2 ? 1 : -1;
  return { tx: ra(HUONG[k][0]), ty: ra(HUONG[k][1]), r: `5S ${8 * e}, 10S ${-14 * e}, 15S ${9 * e}, 20S ${-8 * e}, ${t - 3}S ${6 * e}, ${t}F 0` };
});
// Dây k nối cọc k với cọc k + 1; hai đầu buông ở hai lúc. Dây trên trái và dây trái có cọc 0 cắm trước nên dạt về phía cọc còn treo.
const day = [0, 1, 2, 3].map((k) => {
  const a = Math.min(CAM[k], CAM[(k + 1) % 4]), b = Math.max(CAM[k], CAM[(k + 1) % 4]), xa = b - a > 4, d = k === 0 ? 1 : -1;
  return {
    h: `5S -.4, 15S 2.1, ${a - 4}L 2.1, ${xa ? `${a + 1}S .7, ${b - 4}L .7, ` : `${a}S .6, `}${b}S -.3, ${b + 8}S 0`,
    vong: `5S -.3, 15S 1.5, ${a - 3}L 1.5, ${xa ? `${a + 1}S 1.8, ${b - 3}S 1.5, ` : ""}${b + 2}S -1, ${b + 7}S .4, ${b + 12}S 0`,
    ra: `5S -.4, 15S 1.1, ${a - 2}L 1.1, ${b + 2}S 0`, ...(xa ? { doc: `${a - 4}L 0, ${a}S ${d}, ${b - 5}L ${d}, ${b}S 0` } : {}),
  };
});
const R = hangRao(950, { coc, day, nen: { s: "5S .95, 15S 1.11, 23L 1.11, 25S 1.05, 30L 1.05, 33S 1, 38S .96, 48S 1", tx: "22L 0, 25S .7, 30L .7, 34S 0", ty: "22L 0, 25S .7, 30L .7, 34S 0" } });
export default {
  y: "Nhổ hàng rào: bốn cọc ở bốn góc bị lắc qua lắc lại rồi nhổ bật ra, dây giữa các cọc căng dài và võng xuống, cọc đầu cắm phập trở lại, khựng một nhịp, rồi ba cọc kia phập phập phập, dây bật lên rung theo từng cọc",
  spec: R.spec, ve: R.ve,
};
