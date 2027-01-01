import { spec } from "./_dung.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [16.3333, 12], huong: [1, 0], dai: 12.6667, toi: 17.5, canh: 7.5425, vach: { tam: [20.3333, 12], huong: [1, 0], dai: 16.6667, khuc: 6 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = ["M11.7067 5.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.6267 3.6267H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h10.252l-3.6267 3.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l5.3333-5.3333c.3907-.3907.3907-1.024 0-1.4147l-5.3333-5.3333Z", "M11.7067 5.96C11.316 5.5693 10.6827 5.5693 10.292 5.96 9.9013 6.3507 9.9013 6.984 10.292 7.3747L13.9187 11.0013H3.6667C3.1147 11.0013 2.6667 11.4493 2.6667 12.0013 2.6667 12.5533 3.1147 13.0013 3.6667 13.0013H13.9187L10.292 16.628C9.9013 17.0187 9.9013 17.652 10.292 18.0427 10.4867 18.2373 10.7427 18.336 10.9987 18.336 11.2547 18.336 11.5107 18.2387 11.7053 18.0427L17.0387 12.7093C17.4293 12.3187 17.4293 11.6853 17.0387 11.2947L11.7053 5.9613 11.7067 5.96Z"];
const DUR = 900;
// Mũi tên như cánh tay gõ cửa: xoay quanh đuôi, đuôi gần như đứng yên; mũi chạm vạch khi mui = 1,2 + vong.
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Mũi tên nhấc đầu lên như nắm tay, gõ vạch hai nhịp cốc cốc: nhịp đầu nhẹ, nhấc ra, nhịp sau mạnh hơn, mỗi tiếng vạch giật cong rồi rung, xong hạ tay nằm yên",
  spec: spec(DUR, {
    ...noiD(tenManh(DUR, HINH, {
      mui: "133S -1.1, 150L -1.1, 216.667F 1.3, 233L 1.5, 333.333O -.8, 350L -.8, 433.333F 1.4, 466O 2.5, 516L 2.4, 600S -.2, 683S -.3, 820S 0", duoi: "133S -.3, 217F .5, 333O -.3, 433F .8, 516L .8, 700S -.2, 820S 0",
      nghieng: "133S -11, 150L -11, 216.667F 0, 233L 0, 333.333O -14, 350L -14, 433.333F 0, 516L 0, 650S -3, 790S 0", cup: "133S 5, 217F 0, 250O -5, 333S 5, 433F 0, 470O -8, 516L -8, 690S 2, 820S 0",
    }, HINH.dai)),
    ...vachVong(DUR, HINH.vach, { vong: "210L 0, 240O .8, 290S -.6, 340S .3, 395S -.1, 428L 0, 466O 1.7, 516L 1.6, 590S -.7, 655S .55, 720S -.25, 780S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(veManh(HINH, TEN)).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
