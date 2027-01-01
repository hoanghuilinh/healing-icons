import { spec, net, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { roi } from "./square-caret-down.mjs";
// Ba mũi tên độc lập, mỗi mũi một họ bộ phận riêng (chữ đầu g, t, p). Cánh và thân là con của `chop`.
const CAC = { g: [12, 20.3333], t: [5.6667, 14.3333], p: [18.3333, 10.3333] }, hinh = ([x, y]) => ({ chop: [x, y], canh: [[x - 3, y - 3], [x + 3, y - 3]], duoi: [x, 3.6667] });
/** ten: { g, t, p } mốc của từng mũi (mui, duoi, cup). */
export const muaRoi = (dur, ten) => spec(dur, Object.assign({}, ...Object.entries(CAC).map(([k, v]) => {
  const { chop, can, canhA, canhB, cany } = nhe(tenKeo(dur, hinh(v), ten[k])), con = ({ tx: _, ty: __, ...m }) => ({ ...m, up: `${k}chop` });
  return { [`${k}chop`]: chop, [`${k}can`]: con(can), [`${k}canhA`]: con(canhA), [`${k}canhB`]: con(canhB), [`${k}cany`]: cany };
})), { tron: true });
const ve = (k, c) => veTen(hinh(CAC[k]), c, (p, d, them) => net(k + p, d, c, them)), hai = ve("t", 1) + ve("p", 1) + ve("g", 2);
export default {
  y: "Mưa rào: giọt giữa nặng nhất rơi trước, khép cánh lao xuống, chạm đất toé bẹt hai cánh rồi nẩy lên, giọt trái rơi theo, giọt phải ở xa nhất rơi sau cùng và lâu nhất, mỗi giọt chạm một cú thì toé và nẩy một cái nhỏ hơn",
  spec: muaRoi(900, {
    g: { mui: `120S -.8, 135L -.8, ${roi(135, -0.8, 237, 2.2)}, 272L 2.3, 340L 2.3, 535S -.6, 665S .15, 760S 0`, duoi: "120S -.7, 145L -.7, 237F 1.9, 275O 3.6, 335L 3.6, 550S -.65, 680S .15, 770S 0", cup: "135L 0, 228S 13, 272O -11, 335L -11, 450S 7, 620S 0" },
    t: { mui: `205S -.7, 228L -.7, ${roi(228, -0.7, 335, 2.8)}, 365L 2.85, 385L 2.85, 550S -.45, 700S .1, 800S 0`, duoi: "205S -.6, 240L -.6, 335F 2.4, 370O 4, 395L 4, 570S -.5, 710S .1, 810S 0", cup: "228L 0, 325S 14, 365O -5, 390L -5, 510S 5, 680S 0" },
    p: { mui: `215S -.9, 255L -.9, ${roi(255, -0.9, 402, 5.3)}, 438L 5.4, 680S -.4, 830S 0`, duoi: "215S -.8, 270L -.8, 402F 4.8, 442O 6.9, 465L 6.9, 700S -.4, 845S 0", cup: "255L 0, 385S 14, 438O -11, 470L -11, 610S 4, 760S 0" },
  }),

  ve: { outline: hai, "outline-duo": ve("t", 1) + ve("p", 1) + ve("g", 1), fill: hai, "fill-duo": mo(0.4, ve("t", 2) + ve("p", 2)) + ve("g", 1) },
};
