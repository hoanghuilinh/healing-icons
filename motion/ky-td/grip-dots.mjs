import { conSau, VE } from "../ky/grip-dots.mjs";
import { lao } from "../ky/hammer.mjs";
export default {
  y: "Sâu đo ngóc đầu: cặp chân sau bám chặt, thân trước chùng xuống rồi dựng đứng lên khỏi khung, cái đầu nghiêng qua nghiêng lại dò đường, rồi cả thân đổ sập xuống đất, lưng dồn một gợn nhỏ rồi yên",
  spec: conSau(1000, {
    s: { r: "6S 3, 17S -13, 30L -13, 37F 0", tx: "7S .6, 17S 0, 37L 0, 42S .5, 53S 0" },
    g: { tx: `6S -.3, 18S -1.2, 30L -1.2, ${lao(30, 38, -1.2, 0)}, 43S .3, 53S 0`, ty: `6S .5, 18S -5.1, 30L -5.1, ${lao(30, 38, -5.1, 0.5)}, 43S -1.1, 53S 0`, r: `6S 5, 18S -36, 30L -36, ${lao(30, 38, -36, 0)}` },
    t: { tx: `6S -.9, 18S -4.4, 24S -5.8, 30S -3.4, ${lao(30, 38, -3.4, 0.3)}, 46S 0`, ty: `6S 1.2, 18S -12.1, 24S -12, 30S -11.3, ${lao(30, 38, -11.3, 0.9)}, 43S -.3, 52S 0`, r: `6S 9, 18S -66, 24S -84, 30S -48, ${lao(30, 38, -48, 4)}, 46S 0` },
  }),
  ve: VE,
};
