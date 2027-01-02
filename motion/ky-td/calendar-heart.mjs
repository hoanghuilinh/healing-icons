import { spec } from "./_td.mjs";
import goc from "../ky/calendar-heart.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuLich, hinhLich } from "./_lich.mjs";
const DUR = 1000, HAI = thieuLich(9, 11.554);
const dau = { o: "18.6667 20", s: "110O .88, 130L .88, 235O 1.14, 335G .97, 350L .97, 470O 1.18, 530L 1.18, 690G .95, 830G 1", tx: "110O .2, 130L .2, 235O -.1, 340G 0, 470O .2, 530L .2, 690G 0", ty: "130L 0, 235O -.7, 340G 0, 470O -1, 530L -1, 690G 0", r: "110O -6, 130L -6, 235O 4, 345G -3, 470O 6, 530L 6, 690G 0" };
// Lịch kênh trên góc đáy trái (tâm góc bo), như bị thúc dưới góc phải.
const than = { o: "5.6667 18.3333", r: "160L 0, 265O -7, 350S -5, 490O -17, 540L -17, 690F 0, 770O -2.6, 860F 0", tx: "160L 0, 265O -.4, 350S -.3, 490O -1.7, 540L -1.7, 690F 0" };
const TIM = [[18.67, 15.38], [16.4, 14.33], [14.04, 16.68], [15, 19.5], [18.67, 22], [22.3, 19.5], [23, 16.68], [20.7, 14.33], [18.67, 15.38]];
const M = dua(DUR, dau), vien = (ho) => moc(DUR, HAI, than, null, (t) => { const q = TIM.map((p) => M(t, p)); return q.slice(1).map((p, i) => [q[i], p]); }, { ho, v: 1.8 });
export default {
  y: "Tim bóp lại rồi đập hai nhịp, mỗi nhịp thúc góc phải tờ lịch kênh lên một nấc, nhịp sau mạnh hất nó dựng nghiêng trên góc trái, rồi tờ lịch rơi bịch về, hai khoen nảy lên",
  spec: spec(DUR, {
    than,
    v1: { o: "7.6667 4.3333", up: "than", ty: "690L 0, 760O -1, 860F 0" },
    v2: { o: "16.3333 4.3333", up: "than", ty: "690L 0, 775O -1.3, 880F 0" },
    dau, noi0: vien(5.2).noi0, noi1: vien(3.4).noi1,
  }, { tron: true }),
  ve: hinhLich(goc.ve, HAI),
};
