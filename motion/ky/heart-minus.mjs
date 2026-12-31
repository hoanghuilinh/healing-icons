import { spec } from "./_dung.mjs";
import { timTheo, veTim } from "./heart-2-lock.mjs";
import { truTim } from "./heart-2-minus.mjs";
import { TIM1 } from "./heart-lock.mjs";
const YEN = "m20.3197 13c.6112-1.2529 1.0136-2.6416 1.0136-4.1881.0107-2.8265-2.272-5.1279-5.1013-5.1452-1.7027.0215-3.2853.8799-4.232 2.2933-.9453-1.4147-2.528-2.2719-4.2307-2.2933-2.8307.0172-5.112 2.3187-5.1013 5.1452 0 6.4349 6.612 10.3923 8.7055 11.484.396.2067.8587.2067 1.2547 0 .0796-.0413.176-.0941.2685-.1445";
/** Dấu trừ thúc vào sườn, tim né rồi rơi, bản trong khung và bản tự do dùng chung. */
export const neTim = (dur, tim, ds) => { const T = truTim(ds, dur, { y: 17, trai: 15.3333, phai: 22 }); return { T, bp: timTheo(dur, TIM1, { tim, bp: T.bp, dau: T.dau, nghi: [[20.3197, 13], [12.8955, 20.1515]] }) }; };
const DUR = 900, { T, bp } = neTim(DUR,
  { r: "190L 0, 335O -11, 405L -11, 525F 2.5, 640G -1, 780G 0", tx: "190L 0, 335O .3, 405L .3, 525F 0", ty: "190L 0, 335O -.9, 405L -.9, 525F 1.2, 575L 1.2, 710G -.3, 830G 0", sx: "190L 1, 335O .93, 405L .93, 525F 1, 580O 1.02, 710G .99, 830G 1", sy: "190L 1, 335O 1.02, 405L 1.02, 525F .98, 580O .9, 710G 1.03, 830G 1" },
  [[0, "L", 15.3333, 22], [145, "G", 18.4, 21.2], [170, "L", 18.4, 21.2], [300, "O", 13.6, 20.6], [405, "L", 13.6, 20.6], [540, "G", 15.6, 22.3], [720, "G", 15.3333, 22]]);
export default {
  y: "Dấu trừ co ngắn lấy đà rồi phóng dài thúc vào sườn quả tim, tim nhấc mình ngả ra né, dấu trừ rút về thì tim rơi xuống thấp hơn một nấc, bẹp nhẹ rồi nhổm về chỗ",
  spec: spec(DUR, bp, { tron: true }),
  ve: veTim(TIM1, { yen: YEN, ho: T.ho }, T.ve),
};
