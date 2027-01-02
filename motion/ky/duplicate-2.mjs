import { xien, veXien } from "./duplicate.mjs";
export default {
  y: "Giật khăn bàn: tờ sau rúc vào gầm rồi bị giật phăng chéo xuống phải, tờ trước hẫng chân lơ lửng một thoáng rồi rơi phịch bẹp xuống, tờ sau lùa nhanh trở lại dưới đáy hất nó nẩy lên về chỗ",
  spec: xien(950, true, [3, 10, 37, 48], {
    truoc: { o: "10 17", ty: "6S .3, 8L .3, 13O -1.3, 17L -1.3, 22F 1.6, 29L 1.6, 35O -1.25, 37L -1.25, 43F .35, 49S 0", tx: "6S 0, 11S .9, 17S 0", r: "6S 1.5, 8L 1.5, 14S -8, 17S -6.5, 22F 0, 30L 0, 36O 6, 38L 6, 44F -1, 50S 0", sy: "21L 1, 24O .95, 27L .95, 31S 1", sx: "21L 1, 24O 1.02, 27L 1.02, 31S 1" },
    sau: { tx: "6S -.7, 7L -.7, 12F .8, 26L .8, 32F .1, 35L .1, 43S .2, 50S 0", ty: "6S -.7, 7L -.7, 12F .8, 26L .8, 32F -.6, 35L -.6, 43S .2, 50S 0", r: "6S 2, 7L 2, 13O -6, 20S -2, 26L -2, 33S 3, 42S -1, 50S 0" },
  }),
  ve: veXien(true),
};
