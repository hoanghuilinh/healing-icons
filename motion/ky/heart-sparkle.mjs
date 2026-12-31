import { spec } from "./_dung.mjs";
import { timTheo, veTim } from "./heart-2-lock.mjs";
import { LON, hoDom, veDom } from "./heart-2-sparkle.mjs";
import { TIM1 } from "./heart-lock.mjs";
const YEN = "m20.4983 12.6335c.5093-1.1569.8351-2.4257.8351-3.8216.0107-2.8265-2.272-5.1279-5.1013-5.1452-1.7027.0215-3.2853.8799-4.232 2.2933-.9453-1.4147-2.528-2.2719-4.2307-2.2933-2.8307.0172-5.112 2.3187-5.1013 5.1452 0 6.4349 6.612 10.3923 8.7055 11.484.3707.1937.798.1985 1.1761.0296";
// Tim treo ở khe giữa hai múi như quả chuông: gốc xoay lên đỉnh, mũi tim đung đưa.
const CHUONG = { ...TIM1, mui: "12 4.4" };
// Khoảng hở hẹp hơn 0,02 mỗi bên so với hình gốc để mép khớp răng cưa của hình nghỉ.
const ho = (s) => hoDom(s).replace('stroke-width="4"', 'stroke-width="3.96"');
/** Tim đung đưa và ba đốm, bản trong khung và bản tự do dùng chung. */
export const chuongTim = (dur, tim, { nho, cham, lon }) => timTheo(dur, CHUONG, { tim, bp: { nho: { o: "9.5 10.8333", up: "tim", ...nho }, cham: { o: "16.3333 8.3333", up: "tim", ...cham }, lon: { o: "18 17.952", deu: 90, ...lon } }, dau: [["lon", LON]], nghi: [[20.4983, 12.6335], [12.5497, 20.3255]], khe: 3.1 });
const DUR = 960;
export default {
  y: "Quả tim treo như chiếc chuông nhỏ, mũi tim vung nhẹ về phía đốm lớn rồi lắc mạnh sang trái, đốm lớn bắn ra xoay một phần tư vòng, tim lắc trả thì đốm trong múi trái loé, lắc nhẹ thêm lần nữa thì chấm loé, rồi treo yên",
  spec: spec(DUR, chuongTim(DUR,
    { r: "125O -5, 155L -5, 330O 14, 360L 14, 520S -7, 670S 4, 800S -1.5, 900S 0", sy: "125O .97, 155L .97, 330O 1.03, 520S 1, 960L 1" },
    {
      lon: { s: "125O .62, 155L .62, 330O 1.25, 375L 1.25, 560G .93, 700G 1", r: "125O -25, 155L -25, 365S 97, 560G 88.5, 700G 90", tx: "155L 0, 330O .9, 375L .9, 560G .4, 720G 0", ty: "155L 0, 330O .9, 375L .9, 560G .4, 720G 0" },
      nho: { s: "330O .7, 385L .7, 530O 1.4, 565L 1.4, 720G .95, 840G 1", r: "330O -20, 385L -20, 560G 8, 720G 0" },
      cham: { s: "480G .9, 540L .9, 665O 1.6, 700L 1.6, 860G 1" },
    },
  ), { tron: true }),
  ve: veTim(CHUONG, { yen: YEN, ho }, veDom),
};
