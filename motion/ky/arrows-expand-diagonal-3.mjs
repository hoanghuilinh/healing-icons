import { spec, net, AN } from "./_dung.mjs";
import { gonMoc, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { haiDau, moHai, veHai, nhanMoc } from "./arrows-expand-diagonal-4.mjs";
import { doc } from "../ky-td/_td.mjs";
export const HAI = haiDau(1, -1, 8.3333, 6);
const DO = 180 / Math.PI, L0 = HAI[0].H.dai, so = (n) => +n.toFixed(3);
/** Cung tròn dài l, mỗi đầu lệch g độ so với dây cung: [dây cung, độ võng]. */
const cung = (g, l) => { const a = Math.abs(g) / DO; return a < 1e-4 ? [l, 0] : [(l * Math.sin(a)) / a, (l * (1 - Math.cos(a))) / (2 * a)]; };
/** Nấc cong vẽ sẵn "n1", "n2"...: độ lệch ở mỗi đầu. Nằm ngang, giữa dây cung ở 12 12, bụng xuống dưới, đầu nét phẳng (hai đầu mũi che) để co giãn không lòi ra ngoài mũi; bộ phận "day" xoay về đường chéo. */
export const NAC = [0, 2, 4, 6, 8, 10, 13, 16, 19, 22, 26, 30], veNac = (c) => NAC.map((g, i) => { if (!i) return ""; const d = cung(g, L0)[0], R = so(d / 2 / Math.sin(g / DO)); return net("n" + i, `M${so(12 - d / 2)} 12A${R} ${R} 0 0 0 ${so(12 + d / 2)} 12`, c, AN); }).join("").replaceAll('linecap="round"', 'linecap="butt"');
/**
 * Mũi tên hai đầu mềm như cánh cung. goc: độ lệch ở mỗi đầu thân (dương: bụng cong về góc dưới phải, tối đa 30); ra: thân dài thêm về mỗi phía. Hai đầu mũi quay theo thân nên khớp không gãy.
 */
export const canhCung = (dur, goc, ra, { rieng = [{}, {}], k = 0.8 } = {}) => {
  const G = doc("tx", goc, dur), E = doc("tx", ra, dur), nut = nutCua(goc, ra), day = (t) => cung(G(t), L0 + 2 * E(t)), nac = (t) => NAC.reduce((m, a, i) => (Math.abs(a - Math.abs(G(t))) < Math.abs(NAC[m] - Math.abs(G(t))) ? i : m), 0), n = Math.round(dur * 0.06);
  const mui = gonMoc((t) => (day(t)[0] - L0) / 2, dur, 0.02, nut), p = moHai(dur, HAI, mui, mui, { rieng: [{ lech: nhanMoc(goc, -1), ...rieng[0] }, { lech: goc, ...rieng[1] }], k });
  // Đổi bên: khung có độ cong gần 0 nhất quanh lúc đổi dấu vẽ thân thẳng, giữa khung ấy các nấc (đang ẩn cả) xoay nửa vòng sang bên kia.
  const g = (i) => G((i * dur) / n), doiBen = [];
  for (let i = 3, ben = Math.sign(g(2)); i < n - 2; i++) if (Math.abs(g(i)) > 1 && Math.sign(g(i)) !== ben) { ben = Math.sign(g(i)); doiBen.push([Math.abs(g(i - 1)) < Math.abs(g(i)) ? i - 1 : i, ben]); }
  // Mỗi khung hiện một nấc ("" là thân thẳng); nấc mới hiện đủ rồi nấc cũ mới tắt, nên lúc nào thân cũng đậm đủ (track tự lùi mốc tắt thêm 1 ms; cả hai nằm gọn giữa hai khung ở màn 60 đến 240 Hz).
  const D = [], so2 = (x) => +x.toFixed(2); for (let i = 0; i <= n; i++) { const c = i < 1 || i > n - 2 || doiBen.some(([j]) => j === i) ? 0 : nac((i * dur) / n), m = c ? "n" + c : ""; if (D.at(-1)?.m !== m) D.push({ m, t: i && mocDoi(i, dur) }); }
  const op = (m) => "0L 0, " + D.map((d, i) => (d.m !== m ? "" : `${i ? `${so2(d.t - 0.14)}L 0, ${so2(d.t + 0.39)}L 1` : "1L 1"}, ${D[i + 1] ? `${so2(D[i + 1].t - 0.84)}L 1, ${so2(D[i + 1].t - 0.31)}L 0` : `${dur - 3}L 1, ${dur - 2}L 0`}`)).filter(Boolean).join(", ");
  const o = Object.fromEntries([...new Set(D.map((d) => d.m))].filter(Boolean).map((m) => [m, { o: "12 12", op: op(m) }]));
  p.atl.op = op("");
  const ty = (t) => { const i = nac(t); return i ? (Math.sign(G(t)) * (day(t)[1] - cung(NAC[i], L0)[1]) * 2) / 3 * Math.SQRT1_2 : 0; }, lech = gonMoc(ty, dur, 0.05, nut);
  p.day = { o: "12 12", r: "0L -45", sx: gonMoc((t) => day(t)[0] / cung(NAC[nac(t)], L0)[0], dur, 0.004, nut, 1) ?? "0L 1", ...(lech ? { tx: lech, ty: lech } : {}) };
  for (const k in o) {
    const phia = []; for (let i = 0; i <= n; i++) if (nac((i * dur) / n) && "n" + nac((i * dur) / n) === k && phia.at(-1)?.[1] !== Math.sign(g(i))) phia.push([i, Math.sign(g(i))]);
    let r = "", cu; for (const [i, b] of phia) { const v = b > 0 ? 0 : 180, t = mocDoi(doiBen.findLast(([j]) => j <= i)?.[0] ?? 0, dur) + 7; r += cu === undefined ? `0L ${v}` : `, ${so(t)}L ${cu}, ${so(t + 1)}L ${v}`; cu = v; }
    p[k] = { ...o[k], up: "day", ...(r === "0L 0" ? {} : { r }) };
  }
  return { yen: yenNghi(dur), ...p };
};
const DUR = 950;
export default {
  y: "Thân oằn cong như cánh cung bị kéo, hai mũi chụm theo, rồi buông: thân bật thẳng phóng hai mũi ra hai góc, rung bần bật như dây đàn, hai mũi lắc theo rồi lùi về chỗ",
  spec: spec(DUR, canhCung(DUR, "183.33S 26, 216.67L 26, 316.67S -14, 383.33S 11, 450S -6, 516.67S 2.5, 583.33S 0", "183.33S -.6, 216.67L -.6, 316.67F 1, 400O 1.6, 483.33S 2.8, 516.67L 2.8, 690S -.35, 850S 0"), { tron: true }),
  ve: veHai(HAI, ["M4.3736 21.0406 21.0406 4.3736 19.6264 2.9594 2.9594 19.6264Z", "M2.9593 19.6264 19.6263 2.9595 21.0405 4.3737 4.3736 21.0407 2.9593 19.6264Z"], [["M20.3333 10.6667c-.552 0-1-.448-1-1V4.6667h-5c-.552 0-1-.448-1-1s.448-1 1-1h6c.552 0 1 .448 1 1V9.6667c0 .552-.448 1-1 1Z", "M9.6667 21.3333H3.6667c-.552 0-1-.448-1-1v-6c0-.552.448-1 1-1s1 .448 1 1v5h5c.552 0 1 .448 1 1s-.448 1-1 1Z"], ["M20.3333 10.6667C19.7813 10.6667 19.3333 10.2187 19.3333 9.6667V4.6667H14.3333C13.7813 4.6667 13.3333 4.2187 13.3333 3.6667 13.3333 3.1147 13.7813 2.6667 14.3333 2.6667H20.3333C20.8853 2.6667 21.3333 3.1147 21.3333 3.6667V9.6667C21.3333 10.2187 20.8853 10.6667 20.3333 10.6667Z", "M9.6667 21.3333H3.6667C3.1147 21.3333 2.6667 20.8853 2.6667 20.3333V14.3333C2.6667 13.7813 3.1147 13.3333 3.6667 13.3333 4.2187 13.3333 4.6667 13.7813 4.6667 14.3333V19.3333H9.6667C10.2187 19.3333 10.6667 19.7813 10.6667 20.3333 10.6667 20.8853 10.2187 21.3333 9.6667 21.3333Z"]], veNac),
};
