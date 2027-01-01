import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { BAT, bat, veBat, xoay } from "./expand.mjs";
export const HW = { ...BAT, x1: 2.3333, x2: 21.6667 };
/** Kéo đàn xếp. tren, duoi: hai góc trên, hai góc dưới dang ra (dương) hay ép vào (âm); cao: mép trên và dưới nở ra; quay: độ. */
export const danXep = (dur, { tren, duoi, cao, quay }) => {
  const [a, b, c] = [tren, duoi, cao].map((m) => doc("tx", m, dur)), goc = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => (t) => [x * (y < 0 ? a : b)(t), y * c(t)]);
  return spec(dur, nhe(bat(dur, quay ? xoay(goc, HW, doc("tx", quay, dur)) : goc, HW)), { tron: true });
};
export default {
  y: "Đàn xếp: hai bên ép vào nhau làm khung cao lên, phía trên khép sát hơn, rồi kéo phắt ra hai phía, trên xoè trước như nan quạt, dưới mở theo sau trong khi trên khép bớt, khung dẹt xuống, ép lại một nhịp rồi yên",
  spec: danXep(900, {
    tren: "165S -2.45, 205L -2.45, 335O 1, 400L 1, 530S -.4, 690G .3, 850G 0", duoi: "165S -1.3, 265L -1.3, 335S -1.9, 400L -1.9, 530O 1, 590L 1, 730G -.5, 860G 0",
    cao: "165S 1.7, 205L 1.7, 350O -1.1, 560L -1.1, 700G .5, 850G 0",
  }),
  ve: veBat(HW),
};
