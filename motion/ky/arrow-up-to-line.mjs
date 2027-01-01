import { spec } from "./_dung.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [12, 7.6667], huong: [0, -1], dai: 12.6667, toi: 17, canh: 7.5425, khuc: 8, vach: { tam: [12, 3.6667], huong: [0, -1], dai: 16.6667, khuc: 6 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = [
  "M12.7067 6.96c-.3907-.3907-1.024-.3907-1.4147 0l-5.3333 5.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l3.6267-3.6267v10.252c0 .552.448 1 1 1s1-.448 1-1V10.0813l3.6267 3.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-5.3333-5.3333Z",
  "M12.7067 6.96C12.316 6.5693 11.6827 6.5693 11.292 6.96L5.9587 12.2933C5.568 12.684 5.568 13.3173 5.9587 13.708 6.3493 14.0987 6.9827 14.0987 7.3733 13.708L11 10.0813V20.3333C11 20.8853 11.448 21.3333 12 21.3333 12.552 21.3333 13 20.8853 13 20.3333V10.0813L16.6267 13.708C16.8213 13.9027 17.0773 14.0013 17.3333 14.0013 17.5893 14.0013 17.8453 13.904 18.04 13.708 18.4307 13.3173 18.4307 12.684 18.04 12.2933L12.7067 6.96Z",
];
const DUR = 900;
// Vạch là tấm trần kê hờ: bị húc thì cả tấm nẩy lên rồi rơi về, không võng như dây; mũi tên mất đà nên rơi chậm, chạm đất thì đầu gối nhún.
export default {
  y: "Mũi tên nhún người bật nhảy, đầu cụng trần, vạch trần bị hất nẩy lên khỏi chỗ rồi rơi cạch về, còn mũi tên mất đà buông mình rơi nhẹ, chân chạm đất nhún một cái rồi đứng thẳng",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "140S -1.6, 155L -1.6, 250F 1.3, 290O 1.5, 560S -1.25, 760S .2, 850S 0", duoi: "140S .5, 165L .5, 262F 3.4, 310O 3.9, 500F -.1, 850L 0",
      cup: "140S -6, 155L -6, 240F 5, 290O -9, 440S 4, 570S -6, 760S 0",
    }),
    ...vachVong(DUR, HINH.vach, { di: "140S -.45, 155L -.45, 245S 0, 250L 0, 345O 2.15, 455F -.15, 540O .3, 640F 0", lac: "250L 0, 345O 2.6, 455F 0, 540O -1.2, 640F 0" }),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
