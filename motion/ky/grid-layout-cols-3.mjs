import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { vanh, tam } from "./grid-layout-2.mjs";
// Bình phong ba tấm: p, q là hai vách; e, f là mép trái, mép phải của khung (chỉ chạy ở bản tự do).
// Bản viền: vách là nét chạy liên tục. Bản tô: ba tấm xén bằng mặt nạ trượt (e1 p1 | p2 q2 | q3 f3), hai bên một khe chung dãy mốc nên khe luôn đúng 2; tấm hẹp thì góc bo ép theo bằng sx nên đầu tấm tròn như viên thuốc, không nhọn.
const KHUNG = net("khung", "M19.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V19C3 19.7364 3.597 20.3333 4.3333 20.3333H19.6667C20.4031 20.3333 21 19.7364 21 19V5C21 4.2636 20.4031 3.6667 19.6667 3.6667Z");
/** e, p, q, f: mép trái, vách trái, vách phải, mép phải chạy bao nhiêu (dương là sang phải); root: cả bình phong. Mốc đếm bằng khung 60 Hz. */
export const binhPhong = (dur, { e, p, q, f, root = {} }) => {
  const M = [e, p, q, f].map((m) => k60(m ?? "1L 0")), F = M.map((m) => doc("tx", m, dur));
  const o = "12 12", chay = (i) => ({ o, tx: M[i] }), vien = e || f ? vanh({ n: "khung", khoi: [-9, 2.6667, 33, 21.3333], xen: [["e", 2, -1], ["f", 22, 1]] }) : KHUNG;
  const vach = (c) => net("p", "M9 3.6667V20.3333", c) + net("q", "M15 3.6667V20.3333", c);
  const BA = { a: [["e1", 2, -1, 0], ["p1", 7.3333, 1, 1]], b: [["p2", 9.3333, -1, 1], ["q2", 14.6667, 1, 2]], c: [["q3", 16.6667, -1, 2], ["f3", 22, 1, 3]] };
  const KHOI = { a: [-9, 16], b: [-2, 26], c: [8, 33] }, TAM = (n, c) => tam({ n, khoi: [KHOI[n][0], 2.6667, KHOI[n][1], 21.3333], xen: BA[n].map((x) => x.slice(0, 3)) }, c), moc = Array.from({ length: Math.round(dur * 0.06) + 1 }, (_, i) => Math.min(dur, (i * 50) / 3));
  /** Dãy mốc thẳng từng khung hình, bỏ mốc nằm giữa hai mốc cùng giá trị. */
  const day = (g) => moc.map((t) => [+t.toFixed(3), +g(t).toFixed(4)]).filter(([, v], i, A) => !i || i === A.length - 1 || v !== A[i - 1][1] || v !== A[i + 1][1]).map(([t, v]) => `${t}L ${v}`).join(", ");
  const canh = Object.fromEntries(Object.values(BA).flatMap(([x, y]) => { const sx = day((t) => Math.min(1, (y[1] + F[y[3]](t) - x[1] - F[x[3]](t)) / 4.6667)); return [x, y].map(([n, mep, , i]) => [n, { o: `${mep} 12`, tx: M[i], sx }]); }));
  // Nền giữa hai vách: nửa trái bám vách p, nửa phải bám vách q; mỗi nửa là một tấm giãn từ vách của nó tới vách kia.
  const sx = day((t) => (F[2](t) - F[1](t) + 6) / 6);
  return {
    spec: spec(dur, { root: Object.fromEntries(Object.entries({ o, ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])), khung: { o }, a: { o }, b: { o }, c: { o }, e: chay(0), p: chay(1), q: chay(2), f: chay(3), ...canh, n: { o: "9 12", tx: M[1], sx } }, { tron: true }),
    ve: {
      outline: vach(2) + vien, "outline-duo": mo(0.3, mang("n", "M15 3.6667H9V20.3333H15V3.6667Z", 2)) + vien + vach(1),
      fill: TAM("b", 2) + TAM("c") + TAM("a"), "fill-duo": mo(0.4, TAM("b", 2)) + TAM("c") + TAM("a"),
    },
  };
};
export default {
  y: "Bình phong: vách phải đẩy sang trái một nấc tới sát vách trái, khựng, rồi dồn cả hai vách gập sát vào mép trái để khoang phải rộng thênh, sau đó vách phải kéo trải ra trước, vách trái theo sau",
  ...binhPhong(950, {
    q: "4S .6, 5L .6, 11G -2.3, 14L -2.3, 20F -4.6, 27L -4.6, 37S .9, 46S -.2, 53S 0", p: "15L 0, 20F -2.3, 27L -2.3, 29L -2.3, 40S .7, 49S -.15, 55S 0",
    root: { tx: "19L 0, 22O -1.2, 27S -1, 39S .5, 48S 0" },
  }),
};
