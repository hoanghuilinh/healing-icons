import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// Gốc của họ vòng tròn có bi bên trong (circle-dots, circle-dots-vertical, circle-grid-dots).
// Hình tròn bốn khúc cong như file gốc (vẽ bằng lệnh A thì mép mịn khác đi, motion:ky báo lệch). nguoc: chiều ngược để khoét lỗ.
const so = (n) => +n.toFixed(4), tron = (x, y, r, nguoc) => {
  const k = 0.5514 * r, P = [[0, -r], [r, 0], [0, r], [-r, 0]], T = [[k, 0], [0, k], [-k, 0], [0, -k]], thu = nguoc ? [0, 3, 2, 1, 0] : [0, 1, 2, 3, 0], h = nguoc ? -1 : 1, d = (a, b) => `${so(x + a)} ${so(y + b)}`;
  return `M${d(...P[0])}` + thu.slice(1).map((b, i) => { const a = thu[i]; return `C${d(P[a][0] + h * T[a][0], P[a][1] + h * T[a][1])} ${d(P[b][0] - h * T[b][0], P[b][1] - h * T[b][1])} ${d(...P[b])}`; }).join("") + "Z";
};
export const cung = (x, y, r) => `M${so(x - r)} ${so(y)}a${r} ${r} 0 1 0 ${so(2 * r)} 0a${r} ${r} 0 1 0 ${so(-2 * r)} 0Z`; // file gốc Outline dùng <circle>
/** cham: [tên bộ phận, hướng x, hướng y]; net2: [cách tâm, bán kính] ở hai bản viền, to2: ở hai bản tô; bi1: cách vẽ bi ở Outline. Fill là đĩa khoét lỗ, lỗ đi theo bi. Vòng là bộ phận "v". */
export const veBi = (cham, net2, to2 = net2, bi1 = tron) => {
  const ve = (f, [xa, r, h = tron], ...k) => cham.map(([p, x, y]) => f(p, h(12 + x * xa, 12 + y * xa, r), ...k)).join("");
  const VONG = tron(12, 12, 9.6667), DIA = tron(12, 12, 10.6667);
  const LO = cham.map(([, x, y]) => tron(12 + x * to2[0], 12 + y * to2[0], to2[1], true)).join("");
  // Bi nghỉ chung một mảng, kèm điểm phụ diện tích 0 để khung bao chẵn: lớp riêng của trình duyệt khỏi lệch nửa điểm ảnh.
  const bi = (n, c) => mang("yen", cham.map(([, x, y]) => (n[2] ?? tron)(12 + x * n[0], 12 + y * n[0], n[1])).join("") + "M4 4h0ZM20 20h0Z", c) + ve(mang, n, c, AN);
  return {
    outline: net("v", cung(12, 12, 9.6667)) + bi([...net2, bi1], 2),
    "outline-duo": mang("v", VONG, 2, 'opacity=".3"') + net("v", cung(12, 12, 9.6667)) + bi(net2, 1),
    fill: mang("yen", DIA + LO) + khoet(ve(den, to2), mang("vm", DIA, 1, AN)),
    "fill-duo": mang("v", DIA, 2, 'opacity=".4"') + bi(to2, 1),
  };
};
/** Các kênh viết bằng số khung 60 Hz đổi sang ms. */
export const kenh = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)]));
/** Hình nghỉ "yen" đổi sang hình động ở vài ms đầu và cuối lượt: lỗ khoét mở trước khi đĩa động hiện, đóng sau khi đĩa tắt. */
export const yenBi = (dur, v = {}) => ({ yen: { o: "12 12", op: `0L 1, 3L 1, 4L 0, ${dur - 7}L 0, ${dur - 6}L 1` }, vm: { o: "12 12", op: `0L 0, 2L 0, 3L 1, ${dur - 5}L 1, ${dur - 4}L 0`, ...kenh(v) } });
export const hienBi = (dur) => `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
/** Hộp bi: nghieng là góc của sàn (bi lăn dọc sàn, qua tâm vòng), t m p: quãng lăn của bi trái, giữa, phải dọc sàn; root: cả vòng. */
export const hopBi = (dur, { nghieng, t, m, p, root }) => spec(dur, {
  root: { o: "12 12", ...kenh(root) }, ...yenBi(dur), san: { o: "12 12", r: k60(nghieng) },
  ...Object.fromEntries(Object.entries({ t: [7.3333, t], m: [12, m], p: [16.6667, p] }).map(([k, [x, q]]) => [k, { o: `${x} 12`, up: "san", op: hienBi(dur), tx: k60(q) }])),
}, { tron: true });
export const VE = veBi([["m", 0, 0], ["t", -1, 0], ["p", 1, 0]], [4.6667, 1.3333]);
export default {
  y: "Hộp bi: hộp nghiêng nhẹ sang phải lấy đà rồi chúi hẳn sang trái, ba viên bi lăn dồn về vách thấp, va sát nhau làm hộp dạt theo, hộp lăn trả lại thì bi chạy ngược lên, giãn ra đều chỗ cũ",
  spec: hopBi(900, {
    nghieng: "7S 7, 8L 7, 19S -27, 26L -27, 38S 11, 47S -3, 54S 0",
    t: "7S .5, 9L .5, 17F -2.1, 20S -1.5, 23S -1.75, 27L -1.75, 39S .7, 48S -.2, 54S 0",
    m: "7S .6, 9L .6, 20F -3.15, 23S -2.6, 25S -2.8, 27L -2.8, 38S .9, 47S -.2, 54S 0",
    p: "7S .7, 9L .7, 23F -4.3, 26S -3.85, 27L -3.85, 37S 1.1, 46S -.2, 54S 0",
    root: { tx: "7S .5, 9L .5, 16S -.4, 23S -1.25, 27L -1.25, 38S .7, 47S -.15, 54S 0" },
  }),
  ve: VE,
};
