import { spec, net, mang, mo, track } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
const BIA = "M18.3333 7C19.8067 7 21 8.1933 21 9.6667V17C21 18.4733 19.8067 19.6667 18.3333 19.6667H5.6667C4.1933 19.6667 3 18.4733 3 17V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.1C8.8827 3.6667 9.6253 4.0107 10.132 4.6067L12.164 7H18.332 18.3333Z";
const BIAT = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H8.1C9.1764 2.6667 10.1975 3.1398 10.8939 3.959L12.6268 6H18.3333C20.3589 6 22 7.6411 22 9.6667V17C22 19.0256 20.3589 20.6667 18.3333 20.6667H5.6667C3.6411 20.6667 2 19.0256 2 17V6.3333Z";
/** Cả bìa lắc trên hai góc đáy bo tròn: góc đang tì luôn chạm đất. dat: độ cao mặt đất (dương là hạ xuống, âm là nhảy lên). */
export const lac = (dur, { goc, dat, ngang, vat, sy, sx }) => {
  const G = track("r", goc, dur), D = track("ty", dat, dur), X = track("tx", ngang, dur), K = track("k", vat, dur), Y = track("sy", sy, dur), W = track("sx", sx, dur);
  return khung(dur, "12 20.6667", undefined, (t) => {
    const r = tai(G, t), a = (r * Math.PI) / 180;
    return { r, k: tai(K, t), tx: tai(X, t), ty: tai(D, t) - (6.3333 * Math.abs(Math.sin(a)) + 3.6667 * (1 - Math.cos(a))), sy: tai(Y, t), sx: tai(W, t) };
  });
};
const DUR = 960;
export default {
  y: "Bìa kín mít nén xuống nín thở, phồng căng lên, rồi thứ bên trong húc sang phải, húc sang trái làm cả bìa chồm trên từng góc đáy, thở xì ra và nằm yên",
  spec: spec(DUR, {
    bia: lac(DUR, {
      sy: "150O .86, 190L .86, 310O 1.09, 560G 1.05, 700G .95, 850G 1", sx: "150O 1.05, 190L 1.05, 310O 1.03, 560G 1.02, 700G 1.03, 850G 1",
      goc: "255L 0, 375O 9, 410L 9, 560S -9, 700S 2.5, 830G 0", vat: "255L 0, 360O -4, 410L -3, 545S 4, 690S -1, 830G 0",
      dat: "150O 1.6, 190L 1.6, 310O 2.6, 600L 2.6, 760G 0", ngang: "255L 0, 375O -1.3, 410L -1.3, 560S 1.8, 700S -.2, 830G 0",
    }),
  }),
  ve: {
    outline: net("bia", BIA),
    "outline-duo": mo(0.3, mang("bia", BIA, 2)) + net("bia", BIA),
    fill: mang("bia", BIAT),
    "fill-duo": mo(0.4, mang("bia", BIAT, 2)),
  },
};
