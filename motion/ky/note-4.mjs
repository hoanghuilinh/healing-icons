import { spec, net, mang, mo, khoet, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Mép dưới bị hất lên: nửa trên của tờ giấy đứng yên ở mép dán, nửa dưới trượt lên gối vào nửa trên, nên nét viền không bị bẹp.
/** hat: quãng mép dưới nhấc lên (âm, tối đa 5,5; xuống tối đa .5). lech: hai dòng chữ dạt ngang. */
export const hatGiay = (dur, hat, lech) => {
  const H = track("ty", hat, dur), X = track("tx", lech, dur), o = "12 3.6667", up = "than";
  const dong = (ti, tre) => khung(dur, o, up, (t) => (t + tre >= dur && t < dur ? { tx: tai(X, t), ty: ti * tai(H, t) } : { tx: tai(X, Math.max(0, t - tre)), ty: ti * tai(H, Math.max(0, t - tre)) }));
  return { duoi: { o, up, ty: hat }, d1: dong(0.36, 15), d2: dong(0.64, 30) };
};
const CHU = [["d1", "M16 9.6667H8"], ["d2", "M12.3333 14.3333H8"]], chu = (f) => CHU.map(([n, d]) => f(n, d)).join("");
const TREN = "M3.6667 12.5V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V12.5", DUOI = "M20.3333 12V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V12";
const DAC = (c) => mang("than", "M2.6667 12.6V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V12.6z", c) + mang("duoi", "M21.3333 11.5V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V11.5z", c) + mang("than", "M3.6667 6H20.3333V14.4H3.6667z", c);
const DUR = 1000;
export default {
  y: "Tờ giấy dán ở mép trên trĩu xuống, bị gió hất tung mép dưới lên và nghiêng đi, rồi rủ xuống đu qua lại, hai dòng chữ trôi theo trễ hơn",
  spec: spec(DUR, {
    than: { o: "12 3.6667", r: "140O 3, 380O -10, 430L -9.6, 640G 5, 820G -1.6, 950G 0" },
    ...hatGiay(DUR, "140O .45, 380O -5.4, 440L -5.2, 640G .45, 790G -.6, 930G 0", "140O -.4, 380O 1.1, 440L 1, 640G -.8, 820G .3, 940G 0"),
  }, { tron: true }),
  ve: {
    outline: net("than", TREN) + net("duoi", DUOI) + chu((n, d) => net(n, d, 2)),
    "outline-duo": mo(0.3, mang("than", TREN + "V13H3.6667z", 2), mang("duoi", DUOI + "V11H20.3333z", 2)) + net("than", TREN) + net("duoi", DUOI) + chu((n, d) => net(n, d)),
    fill: khoet(chu((n, d) => netDen(n, d)), DAC(1)),
    "fill-duo": mo(0.4, DAC(2)) + chu((n, d) => net(n, d)),
  },
};
