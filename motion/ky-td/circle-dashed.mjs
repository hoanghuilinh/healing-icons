import { chop, VE } from "../ky/circle-dashed.mjs";
export default {
  y: "Cửa chớp: tám vạch lần lượt xoay đứng dậy thành tám tia mặt trời, cả mặt trời thu mình lại rồi bùng ra, tám tia bắn vọt ra xa, lơ lửng một nhịp, rồi bị hút về sập phập thành vòng",
  spec: chop(1000, {
    goc: (i) => `${3 + i * 0.7}S -10, ${11 + i}S 94, ${15 + i}S 90, 34L 90, 44S -8, 51S 3, 57S 0`,
    xa: (i) => `${12 + i}S -.8, 22S -1.4, 24L -1.4, 31O 3.3, 34S 3, 44S -1, 50S .3, 57S 0`,
    root: { r: "4L 0, 23S -10, 32O 10, 34L 10, 44S -5, 51S 2, 59S 0" }, nen: "3L 1, 19S .52, 24S .46, 31O .8, 34S .74, 44S .88, 50S 1.01, 57S 1",
  }),
  ve: VE,
};
