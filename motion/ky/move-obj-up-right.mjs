import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hinhTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([1, -1], true);
// Ô vuông treo vào đuôi mũi tên bằng sợi dây vô hình dài 8,96: đuôi tới đâu ô đu quanh chỗ đó.
const V = Math.SQRT1_2, RAD = Math.PI / 180, [TX, TY] = H.vat.tam, L = Math.hypot(H.ten.chop[0] - H.ten.duoi[0], H.ten.chop[1] - H.ten.duoi[1]), DAY = Math.hypot(TX - H.ten.duoi[0], TY - H.ten.duoi[1]);
/** ten: mốc của tenKeo; treo: ô đu quanh đuôi tên (độ, âm là đu xuống dưới, dương là đu lên trên); tre: ô lắc thêm quanh tâm nó; chung: dây chùng ngắn lại (dương) hay căng dài ra (âm). */
export const dieu = (dur, ten, { treo, tre, chung }) => {
  const [M, D, E, N, T, R, C] = [ten.mui, ten.duoi, ten.lech, ten.nghieng, treo, tre, chung].map((m) => (m ? doc("tx", m, dur) : () => 0));
  const quanh = (g) => { const a = (135 + g) * RAD; return [Math.cos(a), Math.sin(a)]; }; // hướng từ mũi tới đuôi tên, từ đuôi tới ô
  return spec(dur, { ...nhe({ ...tenKeo(dur, H.ten, ten), vat: khung(dur, `${TX} ${TY}`, undefined, (t) => {
    const [a, b] = quanh(N(t)), l = L + M(t) - D(t), x = H.ten.chop[0] + (M(t) + E(t)) * V + a * l, y = H.ten.chop[1] + (E(t) - M(t)) * V + b * l, [p, q] = quanh(T(t)), d = DAY - C(t);
    return { tx: x + p * d - TX, ty: y + q * d - TY, r: T(t) + R(t) };
  }) }) }, { tron: true });
};
export default {
  y: "Thả diều: mũi tên chùng xuống rồi vọt lên góc, ô vuông bị giật nhấc bổng theo như cái đuôi diều, đu văng xuống dưới, quật ngược lên trên, lúc lắc nhỏ dần, rồi cả diều lẫn đuôi hạ về chỗ",
  spec: dieu(1000, {
    mui: "150S -1.3, 180L -1.3, 300O 3.1, 560L 3, 780G -.3, 920G 0", duoi: "150S -1, 180L -1, 310O 3.3, 560L 3.2, 790G -.3, 930G 0", nghieng: "180L 0, 300O -5, 430S 4, 580S -3, 760S 0", cup: "180L 0, 290O 9, 450S 0",
  }, { chung: "150S .6, 180L .6, 265S -1.3, 350S .3, 470S 0", treo: "180L 0, 260S 5, 400S -24, 560S 15, 720S -6, 880S 0", tre: "180L 0, 270S 8, 430S -12, 590S 8, 750S -3, 900S 0" }),
  ve: veTheo(H),
};
