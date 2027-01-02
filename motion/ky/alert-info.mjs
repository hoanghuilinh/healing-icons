import { spec, net, mang } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Tâng bóng: thân chữ i là cái cổ uốn cong đều từ chân lên đầu, chấm là quả bóng =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), CHAN = [12, 20.3333], L = 11.3333, RAD = Math.PI / 180, NGHI = "M12 20.3333V9.6667C12 9.2985 11.7015 9 11.3333 9H9";
const CHAM = "M12 2.6667C11.2653 2.6667 10.6667 3.2653 10.6667 4 10.6667 4.7347 11.2653 5.3333 12 5.3333 12.7347 5.3333 13.3333 4.7347 13.3333 4 13.3333 3.2653 12.7347 2.6667 12 2.6667Z";
/** Chỗ cách chân w (0 tới 1) khi cổ cong tổng cộng g độ và dài thêm e. */
const cho = (g, e, w = 1) => { const a = g * RAD, l = L + e; return Math.abs(a) < 1e-3 ? [CHAN[0], CHAN[1] - l * w] : [CHAN[0] + (l * (1 - Math.cos(a * w))) / a, CHAN[1] - (l * Math.sin(a * w)) / a]; };
/** q = [g, e]. */
const co = ([g, e]) => {
  if (!g && !e) return NGHI;
  const w = 1 - 0.6667 / (L + e), a = g * RAD, b = a * w, l = (L + e) * w, k = Math.abs(b) < 1e-3 ? l / 3 : ((4 / 3) * Math.tan(b / 4) * l) / b, p = cho(g, e, w), h = cho(g, e), u = [Math.sin(a), -Math.cos(a)], P = (x, y) => `${s(h[0] - u[1] * x + u[0] * y)} ${s(h[1] + u[0] * x + u[1] * y)}`;
  return `M12 20.33C12 ${s(CHAN[1] - k)} ${s(p[0] - Math.sin(b) * k)} ${s(p[1] + Math.cos(b) * k)} ${s(p[0])} ${s(p[1])}C${P(0, -0.3)} ${P(-0.3, 0)} ${P(-0.6667, 0)}L${P(-3, 0)}`;
};
/** cong: góc cong (dương là ngửa sang phải); dai: cổ dài thêm; xa: tâm bóng cách đỉnh đầu (nghỉ là 5), tính dọc hướng đầu; bay: { tu, den, cao }: trong quãng ms đó bóng rời đầu, bay cung parabol vồng thêm `cao`. */
export const tang = (dur, { cong, dai, xa, bay }, nac = [2.5, 0.25]) => {
  const [G, E, D] = [cong, dai, xa].map((m) => doc("tx", m, dur)), tao = () => giuNac(dur, (t) => [G(t), E(t)], nac), day = tao(), P = dangNe(dur, "n", tao(), [0.5, 0.05]);
  const dau = (t) => { const g = G(t), h = cho(g, E(t)), d = 5 + D(t); return [h[0] + Math.sin(g * RAD) * d, h[1] - Math.cos(g * RAD) * d]; }, [A, B] = [dau(bay.tu), dau(bay.den)];
  // Bóng chỉ chạm trán chứ không lún vào: giữ khe với cả dáng trước lẫn dáng sau của cổ.
  const Q = Array.from({ length: Math.ceil(dur * 0.06) + 2 }, (_, i) => day(Math.min((i * 50) / 3, dur)));
  const ne = (t, x, y) => { const i = Math.min(Math.floor(t * 0.06 + 1e-6), Q.length - 2), D_ = [Q[i], Q[i + 1]].flatMap(([g, e]) => { const [u, v] = cho(g, e), c = Math.cos(g * RAD), n = Math.sin(g * RAD); return [[u - 0.2 * c - 0.2 * -n, v - 0.2 * n + 0.2 * c], [u - 1.2 * c, v - 1.2 * n], [u - 3 * c, v - 3 * n], cho(g, e, 0.9), cho(g, e, 0.8)]; }); let k = 0; while (k < 3 && D_.some(([a, b]) => Math.hypot(x - a, y - b) < 3.03)) { k += 0.03; x += Math.sin(G(t) * RAD) * 0.03; y -= Math.cos(G(t) * RAD) * 0.03; } return { tx: x - 12, ty: y - 4 }; };
  const bong = khung(dur, "12 4", undefined, (t) => { const u = (t - bay.tu) / (bay.den - bay.tu), [x, y] = u > 0 && u < 1 ? [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - 4 * bay.cao * u * (1 - u)] : dau(t); return ne(t, x, y); }, [bay.tu, bay.den]);
  const than = lopDang(P, co, "net");
  return {
    spec: spec(dur, { ...P.bp, ...nhe({ bong }) }, { tron: true }),
    ve: { outline: than + mang("bong", CHAM, 2), "outline-duo": than + mang("bong", CHAM), fill: than + mang("bong", CHAM, 2), "fill-duo": than + mang("bong", CHAM, 2, 'opacity=".4"') },
  };
};
export default {
  y: "Tâng bóng: chữ i rụt cổ cho quả bóng lún xuống trán, rồi hất bóng vọt qua đầu ra phía sau, cổ uốn cong ngửa theo đỡ gọn quả bóng, ghì một nhịp, rồi bật thẳng dậy đưa bóng nẩy về đúng chỗ trên đầu",
  ...tang(940, {
    cong: "150S -8, 190L -8, 250S -3, 425S 40, 470S 45, 490L 45, 660S -6, 830S 0", dai: "150S -1, 190L -1, 260S .2, 425L 0, 470S -.3, 490L -.3, 620S .2, 760S 0",
    xa: "150S -2, 205L -2, 240S -1.6, 425L -2, 490L -2, 585L -2, 695O .4, 850S 0", bay: { tu: 235, den: 425, cao: 3.6 },
  }),
};
