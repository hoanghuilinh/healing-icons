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
  y: "Chú hề trong hộp: khung đứt mở hai nắp nhổm lên đón, ô đặc thót người chui tọt vào, nắp vừa sập lại thì bật tung, ô đặc vọt lên khỏi hộp quá cả chỗ cũ kéo mũi tên phóng theo, hộp giật lùi xuống rồi khép nắp",
  ...hopHe(980, {
    y: "30L 0, 200S 7.6, 255L 7.6, 430G -2.3, 530L -2.3, 720G .4, 860G 0", w: "22L 1, 105S .53, 160L .53, 205O .66, 250L .66, 275O .53, 335L .53, 410O 1, 860L 1", h: "30L 1, 105S 1.12, 135L 1.12, 190S .66, 262L .66, 310O 1.1, 360L 1.12, 440O 1, 860L 1",
    nap: "84S 60, 138L 60, 222S 0, 232L 0, 316S 60, 400L 60, 580G -4, 710G 0", no: "95S .9, 160L .9, 200O 1.5, 255L 1.5, 300S .9, 400L .9, 590G 0", nhun: "60L 0, 190S -2.2, 255L -2.2, 380G 1.2, 420L 1.2, 580G -.2, 710G 0",
    ten: { mui: "30L 0, 200S -1, 255L -1, 430G 2.25, 540L 2.25, 740G -.35, 890G 0", duoi: "30L 0, 200S -1, 255L -1, 445G 4.6, 540L 4.6, 750G -.35, 900G 0", cup: "255L 0, 335S 9, 430O -6, 540L -6, 720G 0" },
  }),
};
