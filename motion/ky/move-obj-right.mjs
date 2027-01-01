import { spec, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
export const H = hinhTheo([1, 0], true);
// Tấm là người ném lao đứng trên sàn: thụp là đầu hạ xuống (chân giữ nguyên), người mập ra về phía trước; cả người ngả quanh chân. Đổi cỡ bằng toạ độ nên nét luôn dày 2.
const MAP = 0.26, so = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1.");
const nguoi = (no) => ([h]) => { const w = 4 + h * MAP + 2 * no, c = 16.6667 - h + 2 * no, b = 1.3333 + no, a = `${so(b)} ${so(b)} 0 0 1`; return `M${so(3 - no + b)} ${so(3.6667 + h - no)}h${so(w - 2 * b)}a${a} ${so(b)} ${so(b)}v${so(c - 2 * b)}a${a} ${so(-b)} ${so(b)}h${so(2 * b - w)}a${a} ${so(-b)} ${so(-b)}v${so(2 * b - c)}a${a} ${so(b)} ${so(-b)}Z`; };
/** thup: đầu hạ xuống bao nhiêu (âm là rướn cao); nga: ngả quanh chân (độ, dương là chúi tới); di: chân trượt; buong: lúc tên rời tay; ten: mốc mũi tên từ lúc rời tay (trước đó đuôi dính tay người, cả mũi tên đi theo). */
export const nemLao = (dur, { thup, nga, di, cam, buong, ten }) => {
  const [h, r, x] = [thup, nga, di].map((m) => doc("tx", m, dur)), P = dangNe(dur, "v", (t) => [h(t)], [0.35], { up: "vat", o: "5 20.3333", tranh: [nga, di] });
  const tay = (t) => x(t) + h(t) * MAP + 8.3333 * Math.tan((r(t) * Math.PI) / 180), K = doc("tx", cam, dur); // mép trước của người ở ngang đuôi tên; cam: tay nắm đuôi chặt tới đâu (khe hẹp đi bao nhiêu)
  const M = doc("tx", ten.mui, dur), D = doc("tx", ten.duoi, dur), theo = (f) => ghi((t) => (t <= buong ? tay(t) * Math.min(1, K(t) / 1.5) - K(t) : f(t)), dur);
  const to = (c, no) => lopDang(P, nguoi(no), "mang", c), nv = lopDang(P, nguoi(0), "net");
  return {
    spec: spec(dur, { vat: { o: "5 20.3333", r: nga, tx: di }, ...P.bp, ...nhe(tenKeo(dur, H.ten, { ...ten, mui: theo(M), duoi: theo(D) })) }, { tron: true }),
    ve: noi({ outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, to(2, 0)) + nv + veTen(H.ten, 1), fill: to(1, 1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2, 1)) + veTen(H.ten, 1) }, H.ten),
  };
};
export default {
  y: "Tấm cao là vận động viên ném lao: khuỵu thụp xuống, ngả người ra sau ghì lấy đuôi mũi tên, rồi bật dậy rướn cao quá cỡ, chúi cả người tới phóng mũi tên vọt đi, loạng choạng ngả lại rồi đứng thẳng",
  ...nemLao(940, {
    thup: "185S 4.9, 228L 4.9, 335F -1.05, 440L -1.05, 620S .7, 770S 0", nga: "185S -6, 228L -6, 345F 12, 375O 13, 450L 13, 650S -3, 800S 0", di: "185S -.7, 228L -.7, 345F .7, 450L .7, 650S 0", cam: "185S 1.5, 400L 1.5", buong: 335,
    ten: { mui: "335L .5, 385O 1.4, 490L 1.4, 690G -.35, 850G 0", duoi: "335L .5, 400O 3.6, 490L 3.6, 700G -.35, 860G 0", cup: "228L 0, 320S 9, 390O -7, 490L -7, 670G 0" },
  }),
};
