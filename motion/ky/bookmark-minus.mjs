import { spec, AN } from "./_dung.mjs";
import { vai, veVai } from "./bookmark-check.mjs";
// Như pin-minus: lúc nghỉ là nét gốc, lúc động là một nét dài vẽ bao nhiêu dài bấy nhiêu, nên độ dày và đầu tròn không đổi. "them": bản Fill Duo gốc có dấu dài hơn mỗi bên 0,3333.
// Đoạn v2v-2v-2 cuối nét không bao giờ vẽ tới, chỉ nới khung bao cho nét nằm ngang còn khử răng cưa.
const DAI = 16, P = 18, Y = 9.6667;
/** Dấu trừ nằm giữa dải theo mốc [lúc, đường cong, nửa chiều dài]. */
export const truDai = (moc, dur) => {
  const theo = (f) => moc.map(([t, e, n]) => `${t}${e} ${f(n).toFixed(4)}`).join(", "), HIEN = { op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
  const bp = (them) => ({ o: `12 ${Y}`, up: "vai", tx: theo((n) => 12 + n + them - P), d: theo((n) => (1 - (2 * (n + them)) / DAI) / 1.01), ...HIEN });
  return { tru: bp(0), trud: bp(0.3333), truy: { o: `12 ${Y}`, up: "vai", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
};
const DUR = 880;
export default {
  y: "Dấu trừ co lại thành một chấm làm dải vải chùng dài xuống, rồi bật dài ra hai bên giật dải cuốn rút lên như rèm cuộn, giữ một nhịp rồi dải được thả tuột xuống quá một chút và rủ yên",
  spec: spec(DUR, {
    ...vai(DUR, {
      rut: "150O .85, 220L .85, 410O -4.6, 480L -4.6, 635F .85, 740G -.4, 840G 0",
      sau: "150O .4, 220L .4, 410O .9, 480L .9, 635F .3, 700O .8, 790G -.15, 850G 0",
      xoe: "150O -.4, 200L -.4, 380O .2, 480L .2, 635F -.2, 760G 0",
    }),
    ...truDai([[0, "L", 3], [150, "O", 0.35], [200, "L", 0.35], [375, "O", 4.1], [480, "L", 4.1], [635, "G", 2.7], [760, "G", 3]], DUR),
  }, { tron: true }),
  ve: veVai((ve, s) => { const k = s === "fill-duo" ? 0.3333 : 0; return ve("truy", `M${9 - k} ${Y}H${15 + k}`) + ve(k ? "trud" : "tru", `M${P} ${Y}H${P - 10}v2v-2v-2`, AN); }),
};
