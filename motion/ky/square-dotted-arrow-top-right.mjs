import { hatRoi, khuyet, s } from "./square-dotted-arrow-top-left.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Nam châm: mũi tên rê đầu từ trong ô, hạt ở cạnh nó chĩa vào bị hút cong tới rồi được buông =====
const X = 12.3333, Y = 11.6667, A = 3.6667, B = 7.8333, C = 12, D = 16.1667, E = 20.3333, T = { chop: [X, Y], canh: [[E, Y], [X, A]], duoi: [E, A] };
const HAT = [[B, A], [A, A], [A, B], [A, C], [A, D], [A, E], [B, E], [C, E], [D, E], [E, E], [E, D]];
const nen = ([x, y, a, b, u, v]) => `M${s(Math.max(6, a))} 3.33H6C4.53 3.33 3.33 4.53 3.33 6Q${s(3.3333 + 2 * u)} 12 3.33 18C3.33 19.47 4.53 20.67 6 20.67Q12 ${s(20.6667 - 2 * v)} 18 20.67C19.47 20.67 20.67 19.47 20.67 18V${s(b)}L${s(x)} ${s(y)}Z`;
/** x, y, r, cup: mốc đầu nam châm (r dương là quay mặt sang cạnh trái); hut: hạt gần nhất bị hút xa bao nhiêu; gan: khoảng cách hút mạnh nhất; tam: tầm hút; nhay, tat, tha: lò xo giữ hạt (độ cứng mỗi ms, độ tắt lúc bị hút, độ tắt lúc được buông); vang: dây chùng ra phía ngoài hàng nên hạt được buông văng quá xa gấp mấy lần; nac: nấc đổi dáng tấm nhạt. */
export const namCham = (dur, { x, y, r, cup }, { hut, gan, tam, nhay = 0.036, tat = 0.5, lang, tha = tat, vang = 1, nac = 0.6 }) => {
  const [FX, FY, R, U] = [x, y, r, cup].map((m) => doc("tx", m, dur)), ten = (t) => ({ x: FX(t), y: FY(t), r: R(t), dai: 0, cup: U(t) });
  // Mỗi hạt buộc vào chỗ của nó bằng một lò xo; nam châm kéo tâm lò xo về phía đầu mũi, mạnh dần khi tới gần. Đoạn cuối ép về đúng chỗ.
  const SIM = HAT.map(([p, q]) => { const o = [[0, 0]]; let a = 0, b = 0, va = 0, vb = 0; for (let t = 0; t < dur; t++) { const dx = X + FX(t) - p, dy = Y + FY(t) - q, l = Math.hypot(dx, dy), k = l < gan ? 1 : Math.exp(-(((l - gan) / tam) ** 2)), k0 = Math.exp(-(((Math.hypot(X - p, Y - q) - gan) / tam) ** 2)), F = hut * Math.max(0, k - k0); const g = F < 0.3 ? tha : tat, m = F < 0.3 && a * dx + b * dy < 0 ? 1 / vang ** 2 : 1; va += nhay ** 2 * m * ((F * dx) / l - a) - 2 * g * nhay * va; vb += nhay ** 2 * m * ((F * dy) / l - b) - 2 * g * nhay * vb; a += va; b += vb; const e = t > lang ? Math.cos((Math.min(1, (t - lang) / (dur - 30 - lang)) * Math.PI) / 2) ** 2 : 1; o.push([a * e, b * e]); } return o; });
  const tai = (i, t) => SIM[i][Math.min(dur, Math.round(t))];
  const hat = HAT.map((_, i) => { const k = khung(dur, "0 0", undefined, (t) => ({ tx: tai(i, t)[0], ty: tai(i, t)[1] })); return { tx: k.tx, ty: k.ty }; });
  return hatRoi(dur, T, HAT, { ten, hat, nen: { f: (t) => [...khuyet(T, ten(t), 1, 20.6667), tai(3, t)[0], -tai(7, t)[1]], nac: [nac, nac, nac * 2, nac * 2, nac, nac], ve: nen } });
};
export default {
  y: "Nam châm: mũi tên lùi ra góc rồi chúi vào, quay mặt sang cạnh trái hút mấy hạt giữa cột cong tới gần đầu mũi, rê xuống đáy thì chúng bật về chỗ còn mấy hạt giữa hàng đáy bị hút vồng lên, rồi mũi rút ra, hạt được buông giật nẩy về hàng",
  ...namCham(920, {
    x: "140S .8, 160L .8, 285G -4, 335L -4, 455G -1.1, 505L -1.1, 665S .35, 790S 0", y: "140S -.8, 160L -.8, 285G 1.1, 335L 1.1, 455G 4, 505L 4, 665S -.35, 790S 0", r: "160L 0, 285G 20, 335L 20, 455G -20, 505L -20, 665S 2, 790S 0", cup: "160L 0, 285G 6, 505L 6, 665S 0",
  }, { hut: 2, gan: 4.7, tam: 2.9, lang: 720 }),
};
