import { cuaSap } from "../ky/move-to-bottom.mjs";
export default {
  y: "Cửa sập: ô nhổm lên áp sát đáy khung đứt, hai góc đáy khung khép lại đỡ, rồi sập mở toang xuống hai bên, ô rơi sầm ra hẳn phía dưới, bẹp dí, khung đứt nhẹ bẫng nẩy vọt lên, rồi ô bật nhảy về, khung rơi xuống và hai cánh cửa khép lại",
  ...cuaSap(1020, {
    o: "170S -1.8, 225L -1.8, 365F 4.6, 480L 4.6, 640S -.9, 790F .25, 920S 0", bep: "361L 0, 420O 2.1, 485L 2.1, 620S -.25, 790S 0",
    cua: "170S -10, 232L -10, 375S 55, 480L 53, 660S -9, 850S 0", noc: "170S .6, 240L .6, 400O -2.5, 480L -2.5, 690F .5, 870S 0",
    then: "170S -.3, 247L -.3, 400S 4.6, 485L 4.4, 670S -.6, 860S 0",
  }),
};
