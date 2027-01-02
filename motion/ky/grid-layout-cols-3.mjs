import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { itDang } from "./grid-layout-9.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
import { vanh } from "./grid-layout-2.mjs";
// Bình phong ba tấm: p, q là hai vách; e, f là mép trái, mép phải của khung (chỉ chạy ở bản tự do).
// Bản viền: vách là nét chạy liên tục. Bản tô: ba tấm vẽ chung một nấc nên hai khe luôn đúng 2; tấm hẹp thì góc bo nhỏ dần thành viên thuốc.
const Y = [2.6667, 21.3333], tam = (a, b) => oBo([a, Y[0], b, Y[1]], 2.3333);
const TRAI = ([e, p]) => tam(2 + e, 7.3333 + p), GIUA = ([, p, q]) => tam(9.3333 + p, 14.6667 + q), PHAI = ([, , q, f]) => tam(16.6667 + q, 22 + f);
const KHUNG = net("khung", "M19.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V19C3 19.7364 3.597 20.3333 4.3333 20.3333H19.6667C20.4031 20.3333 21 19.7364 21 19V5C21 4.2636 20.4031 3.6667 19.6667 3.6667Z");
/** e, p, q, f: mép trái, vách trái, vách phải, mép phải chạy bao nhiêu (dương là sang phải); root: cả bình phong. Mốc đếm bằng khung 60 Hz. */
export const binhPhong = (dur, { e, p, q, f, root = {} }) => {
  const M = [e, p, q, f].map((m) => k60(m ?? "1L 0")), F = M.map((m) => doc("tx", m, dur)), P = dangNe(dur, "t", itDang(dur, (t) => F.map((g) => g(t)), 0.45, 0.12), [0.01, 0.01, 0.01, 0.01]);
  const o = "12 12", chay = (i) => ({ o, tx: M[i] }), vien = e || f ? vanh({ n: "khung", khoi: [-9, 2.6667, 33, 21.3333], xen: [["e", 2, -1], ["f", 22, 1]] }) : KHUNG;
  const vach = (c) => net("p", "M9 3.6667V20.3333", c) + net("q", "M15 3.6667V20.3333", c), T = (ve, c) => lopDang(P, ve, "mang", c);
  // Nền giữa hai vách: nửa trái bám vách p, nửa phải bám vách q; mỗi nửa là một tấm giãn từ vách của nó tới vách kia.
  const be = (t) => (F[2](t) - F[1](t) + 6) / 6, sx = Array.from({ length: Math.round(dur * 0.06) + 1 }, (_, i) => Math.min(dur, (i * 50) / 3)).map((t) => `${+t.toFixed(3)}L ${+be(t).toFixed(4)}`).join(", ");
  return {
    spec: spec(dur, { root: Object.fromEntries(Object.entries({ o, ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])), khung: { o }, e: chay(0), p: chay(1), q: chay(2), f: chay(3), n: { o: "9 12", tx: M[1], sx }, ...P.bp }, { tron: true }),
    ve: {
      outline: vach(2) + vien, "outline-duo": mo(0.3, mang("n", "M15 3.6667H9V20.3333H15V3.6667Z", 2)) + vien + vach(1),
      fill: T(GIUA, 2) + T((v) => PHAI(v) + TRAI(v)), "fill-duo": mo(0.4, T(GIUA, 2)) + T((v) => PHAI(v) + TRAI(v)),
    },
  };
};
export default {
  y: "Bình phong: vách phải đẩy sang trái một nấc tới sát vách trái, khựng, rồi dồn cả hai vách gập sát vào mép trái để khoang phải rộng thênh, sau đó vách phải kéo trải ra trước, vách trái theo sau",
  ...binhPhong(950, {
    q: "4S .6, 5L .6, 11G -2.7, 14L -2.7, 20F -6, 27L -6, 37S .9, 46S -.2, 53S 0", p: "15L 0, 20F -3, 27L -3, 29L -3, 40S .7, 49S -.15, 55S 0",
    root: { tx: "19L 0, 22O -1.2, 27S -1, 39S .5, 48S 0" },
  }),
};
