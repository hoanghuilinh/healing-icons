import { xien, veXien } from "./duplicate.mjs";
export default {
  y: "Giật khăn bàn: tờ sau rúc vào gầm rồi bị giật phăng chéo xuống phải, tờ trước hẫng chân lơ lửng một thoáng rồi rơi phịch bẹp xuống, tờ sau lùa nhanh trở lại dưới đáy hất nó nẩy lên về chỗ",
  spec: xien(950, true, [3, 10, 37, 48], {
    truoc: { o: "10 17", ty: "6S .3, 10L .3, 15O -1.3, 18L -1.3, 23F 1.6, 29L 1.6, 35O -1.25, 37L -1.25, 43F .35, 49S 0", tx: "9L 0, 13S .9, 18S 0", r: "6S 1.5, 9L 1.5, 15S -8, 18S -6.5, 23F 0, 30L 0, 36O 6, 38L 6, 44F -1, 50S 0", sy: "21L 1, 24O .95, 27L .95, 31S 1", sx: "21L 1, 24O 1.02, 27L 1.02, 31S 1" },
    sau: { tx: "6S -.4, 7L -.4, 12O 1.15, 26L 1.1, 32F .1, 35L .1, 43S .2, 50S 0", ty: "6S -.7, 7L -.7, 12O 1.15, 26L 1.1, 32F -.6, 35L -.6, 43S .2, 50S 0", r: "6S 2, 7L 2, 13O 7, 20S 5, 26L 5, 33S 3, 42S -1, 50S 0" },
  }),
  ve: veXien(true),
};
