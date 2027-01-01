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
  y: "Đàn xếp: hai bên ép nhẹ vào lấy hơi, rồi kéo phắt ra hai phía, phía trên xoè trước như nan quạt, phía dưới mở theo sau, tới khi cả bốn góc cùng dang hết tay thì khung bè rộng và dẹt xuống, khép lại một nhịp rồi yên",
  spec: danXep(900, {
    tren: "165S -1.4, 205L -1.4, 325O 1, 375L 1, 470S .3, 550O 1, 615L 1, 740G -.4, 860G 0", duoi: "165S -.7, 255L -.7, 325S -1.1, 375L -1.1, 470O 1, 615L 1, 750G -.45, 870G 0",
    cao: "165S .8, 205L .8, 340O -1.1, 450L -1.1, 550O -1.35, 615L -1.35, 740G .4, 860G 0",
  }),
  ve: veBat(HW),
};
