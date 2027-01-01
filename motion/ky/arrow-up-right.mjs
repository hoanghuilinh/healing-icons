import { spec } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
import { hinhCheo } from "./arrow-down-left.mjs";
export const HINH = hinhCheo(1, -1, undefined, { toi: 31, khuc: 8 });
const DUR = 900;
// Mũi và đuôi không đi cùng lúc: lượt đi mũi kéo, đuôi níu lại rồi mới bật theo; lượt về đuôi bị giật trước, mũi bị lôi theo sau.
export default {
  y: "Mũi tên rụt đầu rồi vọt chéo lên góc trên phải, đuôi còn níu chỗ cũ làm thân giãn dài ra rồi mới bật theo, lơ lửng một nhịp thì đuôi bị sợi dây giật ngược về, lôi cả mũi về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "130S -2.3, 145L -2.3, 250F 4.6, 300O 5, 420L 5, 590F -1, 640O -1.2, 850S 0", duoi: "130S -.3, 255L .3, 360F 4.9, 395O 5, 420L 4.9, 530F -2.2, 575O -2.6, 740S .4, 870S 0",
      cup: "130S -4, 145L -4, 240F 8, 300S 8, 390O 0, 440L 0, 560S 7, 740S 0",
    }),
  }, { tron: true }),
  ve: veManh(HINH, {
    than: ["M5 20c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147L17.96 4.6267c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147L5.7067 19.7067c-.1947.1947-.4507.2933-.7067.2933Z", "M5 20C4.744 20 4.488 19.9027 4.2933 19.7067 3.9027 19.316 3.9027 18.6827 4.2933 18.292L17.96 4.6267C18.3507 4.236 18.984 4.236 19.3747 4.6267 19.7653 5.0173 19.7653 5.6507 19.3747 6.0413L5.7067 19.7067C5.512 19.9013 5.256 20 5 20Z"],
    dau: ["M19 14.0133c-.552 0-1-.448-1-1V6h-7.0133c-.552 0-1-.448-1-1s.448-1 1-1h8.0133c.552 0 1 .448 1 1v8.0133c0 .552-.448 1-1 1Z", "M19 14.0133C18.448 14.0133 18 13.5653 18 13.0133V6H10.9867C10.4347 6 9.9867 5.552 9.9867 5 9.9867 4.448 10.4347 4 10.9867 4H19C19.552 4 20 4.448 20 5V13.0133C20 13.5653 19.552 14.0133 19 14.0133Z"],
  }),
};
