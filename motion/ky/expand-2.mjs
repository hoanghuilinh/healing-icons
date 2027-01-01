import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { BAT, bat, veBat, xoay } from "./expand.mjs";
/** Hai mũi tên ở góc trên phải và dưới trái. */
export const H2 = { ...BAT, chan: 4.3333, ten: [1, 3] };
const S2 = Math.SQRT1_2, TAM = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
/** Kéo cả tấm theo đường chéo của hai mũi tên. cang: dãn theo đường chéo đó; bop: thắt ở đường chéo kia; dat: cả tấm bị lôi về phía trên phải (đơn vị dọc đường chéo); quay: độ. */
export const giang = (dur, { cang, bop, dat, quay }, H = H2) => {
  const [a, b, s] = [cang, bop, dat].map((m) => doc("tx", m, dur)), w = (H.x2 - H.x1) / 2 - H.bo;
  const f = (p, t) => { const u = (p[0] - p[1]) * S2, v = (p[0] + p[1]) * S2, du = u * a(t) + s(t), dv = -v * b(t); return [(du + dv) * S2, (dv - du) * S2]; };
  const goc = TAM.map((d) => (t) => f([d[0] * w, d[1] * w], t)), duoi = { 1: (t) => f([8.3333 - H.than, H.than - 8.3333], t), 3: (t) => f([H.than - 8.3333, 8.3333 - H.than], t) };
  const q = quay && doc("tx", quay, dur), D0 = { 1: [20.3333 - H.than, 3.6667 + H.than], 3: [3.6667 + H.than, 20.3333 - H.than] };
  return spec(dur, nhe(q ? bat(dur, xoay(goc, H, q), H, xoay(duoi, H, q, (i) => D0[i])) : bat(dur, goc, H, duoi)), { tron: true });
};
export default {
  y: "Hai đội kéo co: mũi trên phải lôi cả tấm về phía mình, mũi dưới trái giật ngược lại, rồi cả hai cùng ghì hết sức, hai mũi vươn hết cỡ ra hai góc, tấm vuông căng dài theo đường chéo, hai góc trống bẹt ra, buông tay thì bật vuông trở lại",
  spec: giang(900, {
    cang: "115S -.1, 145L -.1, 245O .07, 290L .07, 390O .07, 425L .07, 540O .27, 595L .27, 710G -.06, 850G 0",
    bop: "115S -.08, 145L -.08, 245O .05, 290L .05, 390O .05, 425L .05, 540O .09, 595L .09, 710G -.07, 850G 0",
    dat: "135L 0, 245O 2, 285L 2, 390S -2, 425L -2, 530O 0",
  }),
  ve: veBat(H2, [1, 3], [0, 2]),
};
