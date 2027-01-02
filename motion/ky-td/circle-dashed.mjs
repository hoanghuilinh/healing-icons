import { chop, VE } from "../ky/circle-dashed.mjs";
export default {
  y: "Khẩu độ bung: tám lá thép hé ngược rồi khép xoáy vào giữa, đứng khít một nhịp, bật mở mạnh quá nên cả tám lá văng rời ra ngoài vòng, xoáy theo chiều ngược lại, lơ lửng rồi được hút về ráp thành vòng, nhún một cái",
  spec: chop(1000, {
    goc: () => "8S -12, 10L -12, 20S 56, 22S 50, 26L 50, 33S -22, 35L -22, 43S 7, 51S -2, 58S 0",
    xa: () => "8S .3, 10L .3, 20S -3.2, 22S -2.8, 26L -2.8, 33O 2.3, 35L 2.3, 43S -.6, 52S .15, 58S 0",
    root: { r: "8S -8, 10L -8, 21S 18, 26L 18, 34S -6, 36L -6, 44S 4, 53S -1, 59S 0" }, nen: "8S 1.02, 10L 1.02, 20S .44, 22S .48, 26L .48, 33O .84, 35L .84, 43S .94, 52S 1.01, 58S 1",
  }),
  ve: VE,
};
