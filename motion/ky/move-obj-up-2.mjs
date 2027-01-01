import { spec, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { gocRoi, veGocRoi } from "./focus.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { hinhDut } from "./move-obj-down-2.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// ===== Khung đứt là cái hộp có hai nắp (hai góc trên), ô đặc là chú hề trong hộp =====
export const H = hinhDut(true);
const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), [OX, OY] = H.o, CHAN = 1.6667, RAD = Math.PI / 180;
const o_ = (no) => ([w, h]) => { const W = w + no, L = h + no, b = Math.min(1.3333, w * 0.45) + no, k = `a${so(b)} ${so(b)} 0 0 1`; return `M${so(OX - W + b)} ${so(OY - L)}h${so(2 * (W - b))}${k} ${so(b)} ${so(b)}v${so(2 * (L - b))}${k} ${so(-b)} ${so(b)}h${so(2 * (b - W))}${k} ${so(-b)} ${so(-b)}v${so(2 * (b - L))}${k} ${so(b)} ${so(-b)}Z`; };
/** y: ô đặc chui xuống (dương); w, h: nửa bề ngang, nửa bề cao của ô; nap: hai nắp mở (độ); no: bốn góc khung nới ra; nhun: cả khung dời xuống. */
export const hopHe = (dur, { y, w, h, nap, no, nhun, ten }) => {
  const [Y, W, L, N, E, U] = [["tx", y], ["s", w], ["s", h], ["tx", nap], ["tx", no], ["tx", nhun]].map(([k, m]) => doc(k, m, dur)), g = (f) => ghi(f, dur);
  const vat = nhe({ vat: khung(dur, H.o.join(" "), undefined, (t) => ({ ty: Y(t) })) }).vat, P = dangNe(dur, "o", (t) => [W(t) * 3.3333, L(t) * 3.3333], [0.16, 0.16], { up: "vat", o: H.o.join(" "), tranh: [vat.ty] });
  // Nắp mở quanh đầu dưới của nét: góc hộp đổ ra ngoài.
  const nx = (t) => E(t) + CHAN * Math.sin(N(t) * RAD), ny = (t) => U(t) - E(t) + CHAN * (1 - Math.cos(N(t) * RAD)), am = (f) => (t) => -f(t), day = g((t) => U(t) + E(t));
  const to = (m, n) => lopDang(P, o_(n), "mang", m), nv = lopDang(P, o_(0), "net"), K = (c) => veGocRoi(c, H.khung);
  return {
    spec: spec(dur, { ...nhe(gocRoi(dur, [{ x: g(am(nx)), y: g(ny), r: g(am(N)) }, { x: g(nx), y: g(ny), r: g(N) }, { x: g(E), y: day }, { x: g(am(E)), y: day }], H.khung)), vat, ...P.bp, ...nhe(tenKeo(dur, H.ten, ten)) }, { tron: true }),
    ve: noi({ outline: K(1) + nv + veTen(H.ten, 2), "outline-duo": mo(0.3, to(2, 0)) + K(1) + nv + veTen(H.ten, 1), fill: K(1) + to(1, 1) + veTen(H.ten, 2), "fill-duo": mo(0.4, K(2)) + to(1, 1) + veTen(H.ten, 1) }, H.ten),
  };
};
export default {
  y: "Chú hề trong hộp: khung đứt mở hai nắp, ô đặc thót người chui tọt xuống, nắp sập lại nhốt kín, hộp rung rung, rồi nắp bật tung, ô đặc vọt lên khỏi hộp quá cả chỗ cũ kéo mũi tên phóng theo, hộp khép nắp",
  ...hopHe(980, {
    y: "40L 0, 220S 9.8, 338L 9.8, 443F -1.2, 483O -2.3, 545L -2.3, 730G .4, 870G 0", w: "28L 1, 112S .53, 190L .53, 235O .66, 338L .66, 365O .53, 440L .53, 500O 1, 860L 1", h: "40L 1, 120S 1.12, 155L 1.12, 212S .66, 360L .66, 405O 1.1, 443L 1.12, 508O 1, 860L 1",
    nap: "88S 62, 190L 62, 278S 0, 314L 0, 400S 62, 458L 62, 625G -4, 750G 0", no: "100S .9, 190L .9, 228O 1.5, 345L 1.5, 395S .9, 458L .9, 640G 0", nhun: "190L 0, 228O .3, 338L .3, 420O 1, 580G -.2, 700G 0",
    ten: { mui: "40L 0, 220S -2.4, 338L -2.4, 443F 1.3, 483O 2.25, 555L 2.25, 740G -.35, 890G 0", duoi: "40L 0, 220S -2.2, 338L -2.2, 448F 3.2, 503O 4.6, 555L 4.6, 750G -.35, 900G 0", cup: "338L 0, 428F 9, 488O -6, 555L -6, 720G 0" },
  }),
};
