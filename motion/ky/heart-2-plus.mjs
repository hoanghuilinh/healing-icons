import { spec, net } from "./_dung.mjs";
import { TIM2, timTheo, veTim, netDen } from "./heart-2-lock.mjs";
const CONG = "M19 12.3333V19M22.3333 15.6667H15.6667";
const YEN = "M21.6269 9.3281C21.6945 8.7084 21.6592 8.0614 21.488 7.4078C21.2467 6.4905 20.7213 5.6477 20.008 5.0214C17.3347 2.6773 13.4307 3.6214 11.9987 6.5706C11.7707 6.0999 11.4707 5.6679 11.1107 5.2881C9.176 3.2506 5.9547 3.1666 3.9174 5.1025C1.8801 7.0374 1.7974 10.2584 3.7321 12.2958L11.0388 19.8879C11.5628 20.4331 12.4361 20.4331 12.9601 19.8879L13.6918 19.1282";
/** Dấu cộng và quả tim cùng chạy, bản trong khung và bản tự do dùng chung. */
export const bomTim = (dur, tim, cong) => timTheo(dur, TIM2, { tim, bp: { cong: { o: "19 15.6667", deu: 90, ...cong } }, dau: [["cong", CONG]], nghi: [[21.6269, 9.3281], [13.6918, 19.1282]] });
const DUR = 900;
export default {
  y: "Dấu cộng vặn ngược lấy đà, quay một phần tư vòng bơm tim phồng lên một nấc, quay tiếp phần tư nữa bơm phồng to thêm nấc nữa, tim căng tròn rồi xẹp êm về cỡ cũ",
  spec: spec(DUR, bomTim(DUR,
    { sx: "115O .94, 235L .94, 335O 1.01, 400G .985, 430L .985, 545O 1.07, 590L 1.07, 775G .99, 870G 1", sy: "115O .92, 235L .92, 335O 1.03, 400G 1, 430L 1, 545O 1.125, 590L 1.125, 775G .985, 870G 1" },
    { r: "105O -22, 125L -22, 305S 92, 340L 92, 505S 184, 690G 180", s: "105O .86, 125L .86, 305S 1.02, 360G .92, 505S 1.1, 580L 1.1, 740G .97, 845G 1", tx: "340L 0, 505S -.4, 580L -.4, 740G 0" },
  ), { tron: true }),
  ve: veTim(TIM2, { yen: YEN, ho: () => netDen("cong", CONG, 6) }, (c) => net("cong", CONG, c)),
};
