import { spec } from "./_dung.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [12, 3.6667], huong: [0, -1], dai: 12.6667, toi: 22, canh: 7.5425, vach: { tam: [12, 20.3333], huong: [0, -1], dai: 16.6667, khuc: 6 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = ["m7.3733 9.7067 3.6267-3.6267v10.252c0 .552.448 1 1 1s1-.448 1-1V6.0813l3.6267 3.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147L12.7067 2.96c-.3907-.3907-1.024-.3907-1.4147 0L5.96 8.2933c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0Z", "M7.3733 9.7067 11 6.08V16.332C11 16.884 11.448 17.332 12 17.332 12.552 17.332 13 16.884 13 16.332V6.0813L16.6267 9.708C16.8213 9.9027 17.0773 10.0013 17.3333 10.0013 17.5893 10.0013 17.8453 9.904 18.04 9.708 18.4307 9.3173 18.4307 8.684 18.04 8.2933L12.7067 2.96C12.316 2.5693 11.6827 2.5693 11.292 2.96L5.96 8.2933C5.5693 8.684 5.5693 9.3173 5.96 9.708 6.3507 10.0987 6.984 10.0987 7.3747 9.708L7.3733 9.7067Z"];
const DUR = 900;
// Giữa đuôi và giữa vạch cách nhau 4 + duoi - (di + vong); khe nhìn thấy là số đó trừ 2.
export default {
  y: "Mũi tên ngồi thụp xuống sát vạch rồi duỗi chân đạp: đầu phóng lên trước, chân còn đạp nên thân dài ra và vạch bị đạp lún xuống, chân vừa rời thì vạch bật lên rung bần bật nhỏ dần, mũi tên lơ lửng rồi hạ về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "140S -3, 155L -3, 255F 1.9, 300O 2.5, 450L 2.5, 700S -.5, 850S 0", duoi: "140S -1.15, 170L -1.15, 255F -2.85, 328F .9, 380O 1.25, 460L 1.25, 710S -.6, 850S 0",
      cup: "140S -5, 155L -5, 245F 9, 320O -5, 450S 0",
    }),
    ...vachVong(DUR, HINH.vach, { di: "165L 0, 255F -.7, 270L -.7, 355S .1, 450S 0", vong: "165L 0, 255F -1, 270L -1, 355S 1, 420S -.6, 485S .55, 550S -.4, 615S .2, 680S 0" }),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
