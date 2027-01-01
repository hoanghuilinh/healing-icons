import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { THE, NEN, MAT, MATD, KEPT, KEPD, dong } from "./id-badge.mjs";
const DAU = "M8.3587 12.384C9.2931 12.384 10.0507 11.6267 10.0507 10.692C10.0507 9.7573 9.2931 9 8.3587 9C7.4243 9 6.6667 9.7573 6.6667 10.692C6.6667 11.6267 7.4243 12.384 8.3587 12.384Z", VAI = "M10.922 16.6667C11.3564 16.6667 11.6895 16.2527 11.5779 15.8328C11.1993 14.4081 9.9023 13.3587 8.3587 13.3587C6.8151 13.3587 5.518 14.4081 5.1395 15.8328C5.0279 16.2527 5.3609 16.6667 5.7953 16.6667H10.922Z";
const KEP = "M14.3333 3.3333V7H9.6667V3.3333C9.6667 2.0447 10.7113 1 12 1C13.2887 1 14.3333 2.0447 14.3333 3.3333Z";
// Kẹp là dây rút: vòng trên giữ chỗ, đáy đi theo thẻ, hai sợi giữa dài ra đúng bằng quãng thẻ tụt. Lúc nghỉ là hình gốc liền.
const cat = (n, d, c) => net(n, d, c, AN).replace('stroke-linecap="round"', 'stroke-linecap="butt"');
const KEPN = net("yen", KEP) + cat("vong", "M9.6667 4V3.3333C9.6667 2.0447 10.7113 1 12 1C13.2887 1 14.3333 2.0447 14.3333 3.3333V3.9") + cat("day", "M9.6667 3.6V6.8M14.3333 3.6V6.8") + cat("day2", "M9.6667 6.5V7H14.3333V6.5") + [["vong", "M9.6667 3.3V4.7M14.3333 3.3V4.7"], ["day2", "M9.6667 5.7V7M14.3333 5.7V7"]].map(([n, d]) => cat(n, d).replace('stroke-width="2"', 'stroke-width="1.2"')).join("");
const kepT = (c, goc, y0, y1) => mang("yen", goc, c) + mang("vong", `M9.6667 ${y0 + 0.67}V${y0}C9.6667 ${y0 - 1.2886} 10.7113 ${y0 - 2.3333} 12 ${y0 - 2.3333}C13.2887 ${y0 - 2.3333} 14.3333 ${y0 - 1.2886} 14.3333 ${y0}V${y0 + 0.67}Z`, c, AN) + mang(c === 2 ? "dayt" : "dayd", `M9.6667 ${y0}H14.3333V${y1 - 0.55}H9.6667Z`, c, AN) + mang("day2", `M9.6667 ${y1 - 1.4}V${y1 - 0.5333}C9.6667 ${y1 - 0.2388} 9.9055 ${y1} 10.2 ${y1}H13.8C14.0945 ${y1} 14.3333 ${y1 - 0.2388} 14.3333 ${y1 - 0.5333}V${y1 - 1.4}Z`, c, AN) + mang("day2", `M10.8 ${y0}H13.2V${y1 - 0.6}H10.8Z`, c, AN);
/** keo: thẻ tụt xuống bao nhiêu; vong: vòng trên của kẹp bị kéo theo. */
export const dayRut = (dur, keo, vong) => {
  const K = track("ty", keo, dur), V = track("ty", vong, dur), op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const day = (o, d) => ({ ...khung(dur, `12 ${o}`, undefined, (t) => ({ ty: tai(V, t), sy: 1 + (tai(K, t) - tai(V, t)) / d })), op });
  return { the: { o: "12 12", ty: keo }, day2: { o: "12 7", ty: keo, op }, vong: { o: "12 1", ty: vong, op }, yen: { o: "12 1", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, day: day(3.6, 3.2), dayt: day(2.3333, 2.45), dayd: day(3.3333, 2.7834) };
};
const DUR = 920, chi = (c) => mang("dau", DAU, c) + mang("vai", VAI, c) + net("d1", "M14 11H17.6667", c) + net("d2", "M14 15H17.6667", c);
export default {
  y: "Thẻ bị giật thẳng xuống khỏi kẹp như dây rút, dây căng dài ra giữ một nhịp rồi rút phắt thẻ bật lên quá chỗ cũ, người và hai dòng chữ trong thẻ nảy trễ theo",
  spec: spec(DUR, {
    ...dayRut(DUR, "100O -.7, 285O 3, 375L 3, 530F -1.45, 580O -1.55, 730G .45, 870G 0", "150L 0, 285O .7, 400L .7, 520O 0"),
    dau: { o: "8.3587 10.692", up: "the", ty: "120L 0, 215O -.45, 370G .5, 420L .5, 530F 1.1, 620O -.5, 770G .25, 890G 0" },
    vai: { o: "8.3587 16.6667", up: "the", ty: "120L 0, 215O -.45, 370G .4, 420L .4, 530F 1, 640O -.6, 780G .2, 895G 0" },
    d1: { o: "15.8333 11", up: "the", ty: "120L 0, 230O -1.1, 380G .3, 425L .3, 540F 1, 655O -1.1, 795G .3, 900G 0" },
    d2: { o: "15.8333 15", up: "the", ty: "120L 0, 245O -1.1, 390G .3, 430L .3, 550F 1, 680O -1.1, 810G .3, 905G 0" },
  }, { tron: true }),
  ve: {
    outline: net("the", THE) + KEPN + chi(2),
    "outline-duo": mang("the", NEN, 2, 'opacity=".3"') + net("the", THE) + KEPN + chi(1),
    fill: kepT(2, KEPT, 2.3333, 5.3333) + khoet(den("dau", DAU) + den("vai", VAI) + den("d1", dong(11)) + den("d2", dong(15)), mang("the", MAT)),
    "fill-duo": mang("the", MATD, 2, 'opacity=".4"') + kepT(1, KEPD, 3.3333, 6.6667) + chi(1),
  },
};
