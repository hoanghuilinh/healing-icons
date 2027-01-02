import { spec, net, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { nghiMang } from "./subscription.mjs";
// ===== Nắp chai: tám múi răng, mỗi múi là một cung tròn đi qua hai khe; nc[i] là múi i nhô ra (âm là bị bóp vào) =====
const D = Math.PI / 180, H = 3.1101, G = 7.5084, n1 = (n) => `${+n.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1.");
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333";
// Hình nghỉ từng kiểu đúng bản web đang vẽ (sau khi chuẩn hoá).
const NGHI = "M21.667 12c0-1.427-.9-2.633-2.159-3.11.553-1.226.336-2.717-.672-3.725s-2.499-1.226-3.725-.672c-.476-1.26-1.684-2.158-3.11-2.158s-2.633.9-3.109 2.158c-1.227-.554-2.717-.336-3.725.672s-1.226 2.5-.672 3.726c-1.26.476-2.159 1.684-2.159 3.109s.9 2.633 2.159 3.11c-.554 1.226-.336 2.717.672 3.725s2.498 1.226 3.725.672c.476 1.26 1.684 2.158 3.11 2.158s2.633-.9 3.109-2.158c1.226.553 2.717.336 3.725-.672s1.227-2.5.672-3.726A3.325 3.325 0 0 0 21.667 12";
const DUO = "M21.667 12c0-1.427-.9-2.633-2.159-3.11a3.33 3.33 0 0 0-.672-3.725 3.325 3.325 0 0 0-3.725-.672A3.325 3.325 0 0 0 12 2.335c-1.425 0-2.633.9-3.109 2.158a3.325 3.325 0 0 0-3.725.672 3.33 3.33 0 0 0-.672 3.726A3.325 3.325 0 0 0 2.336 12c0 1.425.9 2.633 2.159 3.11a3.33 3.33 0 0 0 .672 3.725 3.325 3.325 0 0 0 3.725.672 3.325 3.325 0 0 0 3.11 2.158c1.425 0 2.633-.9 3.109-2.158a3.33 3.33 0 0 0 3.725-.672 3.325 3.325 0 0 0 .672-3.726A3.325 3.325 0 0 0 21.667 12";
const DAC = "M22.6667 12c0-1.4627-.7573-2.8187-1.9533-3.6093.2867-1.4053-.1373-2.9-1.1707-3.9333s-2.5293-1.4573-3.9333-1.1707c-.792-1.196-2.1467-1.9533-3.6093-1.9533s-2.8187.7573-3.6093 1.9533c-1.4093-.2907-2.9.1373-3.9333 1.1707-1.0347 1.0347-1.4573 2.528-1.1707 3.9333C2.0908 9.1814 1.3335 10.536 1.3335 12s.7573 2.8173 1.9533 3.6093c-.2867 1.4053.136 2.8987 1.1707 3.9333 1.0333 1.0347 2.5267 1.456 3.9333 1.1707.7907 1.196 2.1453 1.9533 3.6093 1.9533s2.8173-.7573 3.6093-1.9533c1.4013.2867 2.8987-.1373 3.9333-1.1707s1.4573-2.528 1.1707-3.9333c1.196-.7907 1.9533-2.1467 1.9533-3.6093Z";
const vien = (v) => {
  if (v.every((x) => !x)) return NGHI;
  const P = Array.from({ length: 8 }, (_, i) => { const r = Math.hypot(H, G) + (v[i] + v[(i + 7) % 8]) * 0.3, a = (i * 45 - 112.5) * D; return [12 + r * Math.cos(a), 12 + r * Math.sin(a)]; });
  let [x, y] = P[0].map((a) => +a.toFixed(1)), d = `M${n1(x)} ${n1(y)}`;
  for (let i = 0; i < 8; i++) { const q = P[(i + 1) % 8], a = (i * 45 - 90) * D, l = Math.hypot(q[0] - P[i][0], q[1] - P[i][1]) / 2, c = 9.6667 + v[i] - ((q[0] + P[i][0]) / 2 - 12) * Math.cos(a) - ((q[1] + P[i][1]) / 2 - 12) * Math.sin(a), r = n1((l * l + c * c) / 2 / c), X = +q[0].toFixed(1), Y = +q[1].toFixed(1); d += `a${r} ${r} 0 0 1 ${n1(X - x)} ${n1(Y - y)}`; x = X; y = Y; }
  return d + "Z";
};
/** no: múi nhô ra, mốc thứ hai và ba (lúc bật) viết cho múi trên cùng, bốn múi lẻ trễ hơn bốn múi chẵn `cach` ms nên lúc nào viền cũng tròn và tâm đứng yên; nho: cặp đầu nhô hơn bấy nhiêu lúc mở để thấy vòng xoay; quay: nắp xoay (độ), kết thúc ở bội của 45; tich: kênh của dấu tích. */
export const vanNap = (dur, { no, nho, cach, quay, tich, root }, nac = 0.25) => {
  const M = Array.from({ length: 8 }, (_, i) => doc("tx", no.split(", ").map((m, j) => { let [, t, c, a] = /^([\d.]+)(\w) (.+)$/.exec(m); if (j === 1 || j === 2) t = +t + (i % 2) * cach; if ((j === 2 || j === 3) && i % 4 === 0) a = +a + nho; return `${t}${c} ${a}`; }).join(", "), dur));
  const P = dangNe(dur, "n", giuNac(dur, (t) => M.map((f) => f(t)), M.map(() => nac)), M.map(() => 0.01), { up: "nap", tranh: [quay] }), T = (c) => net("tich", TICH, c), V = (k, c) => lopDang(P, vien, k, c);
  return {
    spec: spec(dur, { ...(root ? { root } : {}), ...P.bp, nap: { o: "12 12", deu: 45, r: quay }, tich: { o: "12 12", ...tich } }, { tron: true }),
    ve: { outline: V("net") + T(2), "outline-duo": mo(0.3, V("mang", 2)) + V("net").replace(NGHI, DUO) + T(1), fill: khoet(netDen("tich", TICH, 1.9867), nghiMang(V("dac"), "n0", DAC)), "fill-duo": mo(0.4, V("dac", 2)) + T(1) },
  };
};
export default {
  y: "Vặn nắp chai: cả viền răng bị bóp siết vào và vặn ngược lấy đà, rồi nắp xoay tới một khấc, múi răng bật nở ra hai đợt xen kẽ tạch tạch, đợt sau khớp thì nắp khoá, dấu tích quất ra hết nét",
  ...vanNap(920, {
    no: "150S -1.1, 185L -1.1, 300O .3, 480L .3, 660G -.12, 780G 0", nho: 0.35, cach: 18, quay: "150S -16, 180L -16, 440G 49, 560G 44, 680G 45",
    tich: { d: "150S .12, 330L .12, 480O 0", r: "150S -5, 330L -5, 480O 2, 660G 0", s: "150S .92, 330L .92, 490O 1.06, 680G .98, 800G 1" },
  }),
};
