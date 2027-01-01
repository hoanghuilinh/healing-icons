import { spec } from "./_dung.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [7.6667, 12], huong: [-1, 0], dai: 12.6667, toi: 19, canh: 7.5425, vach: { tam: [3.6667, 12], huong: [-1, 0], dai: 16.6667, khuc: 0 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = [
  "M20.3333 11H10.0813l3.6267-3.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-5.3333 5.3333c-.3907.3907-.3907 1.024 0 1.4147l5.3333 5.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.6267-3.6267h10.252c.552 0 1-.448 1-1s-.448-1-1-1Z",
  "M20.3333 11H10.0813L13.708 7.3733C14.0987 6.9827 14.0987 6.3493 13.708 5.9587 13.3173 5.568 12.684 5.568 12.2933 5.9587L6.96 11.292C6.5693 11.6827 6.5693 12.316 6.96 12.7067L12.2933 18.04C12.488 18.2347 12.744 18.3333 13 18.3333 13.256 18.3333 13.512 18.236 13.7067 18.04 14.0973 17.6493 14.0973 17.016 13.7067 16.6253L10.08 12.9987H20.332C20.884 12.9987 21.332 12.5507 21.332 11.9987 21.332 11.4467 20.884 10.9987 20.332 10.9987L20.3333 11Z",
];
const DUR = 850;
// Phanh: đầu tên khựng trước vạch (khe 0,8, không chạm nên vạch đứng yên), hai cánh xoè ra hãm, đuôi còn trớn dồn tới.
export default {
  y: "Mũi tên nhích lùi rồi trượt nhanh về phía vạch, chợt xoè hai cánh phanh gấp, mũi khựng lại sát vạch mà không chạm, đuôi còn trớn dồn ngắn vào đầu như xe phanh dúi, giật giật hai nhịp rồi giãn về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "150S -1.7, 185L -1.7, 310F .5, 350O 1.2, 480L 1.2, 640S -.3, 780S 0", duoi: "150S -2.5, 205L -2.5, 335F 3.4, 400O 7.2, 480S 4.6, 545S 5.3, 690S -.5, 800S 0", cup: "150S 5, 220L 5, 320O -13, 480L -13, 640S 0",
    }),
    ...vachVong(DUR, HINH.vach, {}),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
