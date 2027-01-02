import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { em, noiDay } from "./u-turn-to-left.mjs";
// ===== Dấu cộng là bánh răng, khung nét đứt là dải xích chạy quanh: mỗi lượt xích đi đúng một mắt nên dừng lại là về hình cũ =====
// Đường ray đo theo độ dài, từ mép tấm trái ở nóc, vòng qua hai góc bên phải, về mép tấm trái ở đáy.
const BO = 2.6667, CUNG = (BO * Math.PI) / 2, A = 12, B = A + CUNG, C = B + 11.3333, D = C + CUNG, HET = D + 12, NUT = [(A + B) / 2, (C + D) / 2];
const MAT = [[-1.5, -1.5], [4.6667, 8], [A, B], [B + 4, B + 7.3333], [C, D], [D + 4, D + 7.3333], [HET + 1.5, HET + 1.5]];
const TAM = "M7 20.3333H5C3.5272 20.3333 2.3333 19.1394 2.3333 17.6667V6.3333C2.3333 4.8606 3.5272 3.6667 5 3.6667H7V20.3333Z", TAMD = "M7 2.6667H5C2.9779 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.9779 21.3333 5 21.3333H7C7.5521 21.3333 8 20.8854 8 20.3333V3.6667C8 3.1146 7.5521 2.6667 7 2.6667Z";
const NGHI = "M19 3.6667c1.4733 0 2.6667 1.1933 2.6667 2.6667M21.6667 17.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667M11.6667 3.6667H15M11.6667 20.3333H15M21.6667 10.3333V13.6667";
/** Chỗ trên ray; x, y: ray phình ra ngoài bấy nhiêu ở cạnh phải, ở nóc và đáy (hai đầu ray vẫn dính mép tấm). */
const ray = (x, y) => (k) => {
  const [p, q, n, m] = k < A ? [7 + k, 3.6667, 0, -1] : k > D ? [19 - (k - D), 20.3333, 0, 1] : k > B && k < C ? [21.6667, 6.3333 + k - B, 1, 0] : (() => { const g = (k <= B ? k - A : k - C + CUNG) / BO, n_ = Math.sin(g), m_ = -Math.cos(g); return [19 + BO * n_, (k <= B ? 6.3333 : 17.6667) + BO * m_, n_, m_]; })();
  const w = em(k / 10) * em((HET - k) / 10); return [p + n * x * w, q + m * y * w];
};
/** xich: quãng chạy tính bằng mắt (1 là trọn một mắt); phinh: ray phình (phan: [phần ngang, phần dọc]); tam: tấm trái dời ngang, nga: nghiêng quanh giữa tấm; quay, to: dấu cộng. */
export const keoXich = (dur, { xich, phinh, tam, nga, quay, to }, phan, nac = [0.04, 0.2]) => {
  const [U, G, P] = [xich, phinh, tam].map((m) => doc("tx", m, dur));
  // Mắt xích đang ra hoặc vào mép tấm thì đầu nét bám theo mép tấm.
  const F = dangNe(dur, "k", (t) => { const u = U(t), v = u - Math.floor(u + 1e-6), g = Math.round(G(t) / nac[1]) * nac[1], bam = v > 0.06 && v < 0.94; return [Math.round(v / nac[0]) * nac[0] >= 0.99 ? 0 : Math.round(v / nac[0]) * nac[0], g, bam ? Math.max(0, Math.round(P(t) / 0.25) * 0.25) : 0]; }, [0.005, 0.05, 0.05]);
  const duong = ([v, g, p]) => {
    if (!v && !g) return NGHI;
    const R = ray(g * phan[0], g * phan[1]);
    return MAT.slice(0, -1).map(([a, b], i) => { const [c, d] = MAT[i + 1], x = Math.max(p, a + (c - a) * v), y = Math.min(HET - p, b + (d - b) * v); return y - x < (i < 5 ? 0.3 : 1) ? "" : noiDay(R, [x, ...NUT.filter((k) => k > x + 1 && k < y - 1), y]); }).join("");
  };
  const x = (c) => lopDang(F, duong, "net", c), cong = (c) => net("cong", "M14.3333 8.6667V15.3333M17.6667 12H11", c);
  return {
    spec: spec(dur, { ...F.bp, tam: { o: "4.6667 12", tx: tam, r: nga }, cong: { o: "14.3333 12", deu: 90, r: quay, s: to } }, { tron: true }),
    ve: { outline: x(1) + net("tam", TAM) + cong(2), "outline-duo": x(1) + mang("tam", TAM, 2, 'opacity=".3"') + net("tam", TAM) + cong(1), fill: x(1) + mang("tam", TAMD) + cong(2), "fill-duo": mo(0.4, x(2)) + mang("tam", TAMD) + cong(1) },
  };
};
export default {
  y: "Bánh răng kéo xích: dấu cộng vặn ngược lấy đà, rồi quay phắt một phần tư vòng, kéo dải nét đứt chạy quanh một mắt, mắt mới chui ra từ nóc tấm trái, mắt cuối lùa vào đáy tấm, hích tấm dạt sang trái, khung văng phồng ra rồi khớp lại",
  ...keoXich(900, {
    xich: "150S -.1, 185L -.1, 420S 1.07, 600S .97, 720S 1", phinh: "185L 0, 350S 1, 470L 1, 660S -.15, 800S 0",
    tam: "150S .5, 200L .5, 325S .6, 440O -.95, 500L -.95, 670S .25, 810S 0", nga: "325L 0, 440S -1.5, 510L -1.5, 680S .5, 820S 0",
    quay: "150S -16, 185L -16, 400S 95, 560S 89, 720S 90", to: "150S .86, 185L .86, 340S 1.2, 470L 1.2, 640S .95, 780S 1",
  }, [1, 2.2]),
};
