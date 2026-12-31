import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
export const BONG = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12S17.3387 2.3333 12 2.3333Z";
export const KHOI = "M12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12C1.3333 13.8607 1.8281 15.7012 2.7486 17.2936C3.065 17.8873 2.621 19.9635 1.6255 20.9596C1.3468 21.2389 1.2583 21.6563 1.3996 22.024C1.5403 22.3925 1.8853 22.6437 2.2792 22.6653C2.3847 22.6712 2.4921 22.6737 2.6008 22.6737C4.1268 22.6737 5.9804 22.1308 7.1887 21.5122C8.0904 21.9706 9.0435 22.2961 10.0299 22.4822C10.6751 22.6046 11.3379 22.6665 11.9999 22.6665C17.8814 22.6665 22.6666 17.8813 22.6666 11.9998S17.8815 1.3333 12 1.3333Z";
const THAN = "M12 17V12.3333C12 11.9652 11.7015 11.6667 11.3333 11.6667H10.3333", CHAM = "M12 9C11.264 9 10.6667 8.4013 10.6667 7.6667C10.6667 6.932 11.264 6.3333 12 6.3333C12.736 6.3333 13.3333 6.932 13.3333 7.6667C13.3333 8.4013 12.736 9 12 9Z";
const THANT = "M12 18C11.4479 18 11 17.5521 11 17V12.6667H10.3333C9.7812 12.6667 9.3333 12.2188 9.3333 11.6667C9.3333 11.1146 9.7812 10.6667 10.3333 10.6667H11.3333C12.2526 10.6667 13 11.414 13 12.3333V17C13 17.5521 12.5521 18 12 18Z";
const muot = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
/** Chấm chạy trọn một vòng quanh thân chữ theo chiều kim đồng hồ: ra sườn phải, chui dưới chân chữ, lên sườn trái rồi về đầu chữ.
 * T0, T1: lúc rời và lúc đáp; lui: góc lùi lấy đà (độ); nhun: chấm hạ theo thân lúc lấy đà; lun: chấm ấn thân lúc đáp; day: chấm cách tâm bao xa khi ở dưới chân chữ. */
export const chamVong = (dur, { T0, T1, lui = 14, nhun = 1.1, lun = 1.2, day = 6.05 }) => khung(dur, "12 7.6667", "bong", (t) => {
  const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * muot(u);
  const g = t < T0 ? -lui * muot(t / T0) : -lui + (360 + lui) * e, a = ((90 - g) * Math.PI) / 180, R = 4.3333 + (day - 4.3333) * Math.sqrt((1 - Math.sin(a)) / 2);
  const xuong = t < T0 ? nhun * muot(t / T0) : nhun * (1 - muot((t - T0) / 60)), dap = t < T1 ? 0 : t < T1 + 65 ? lun * Math.sin((Math.PI / 2) * ((t - T1) / 65)) : lun * (1 - muot((t - T1 - 65) / 150)) - 0.18 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - T1 - 180) / 130)));
  return { tx: R * Math.cos(a), ty: 4.3333 - R * Math.sin(a) + xuong + dap };
});
const DUR = 900;
export default {
  y: "Chữ i nhún xuống hất chấm văng khỏi đầu, chấm lăn trọn một vòng trong lòng bong bóng, thân chữ nhảy lên cho chấm chui qua dưới chân, chấm về đáp xuống đầu chữ, bong bóng lăn ngược theo đà rồi yên",
  spec: spec(DUR, {
    bong: { o: "12 12", r: "130G 0, 330O -7.5, 440G -6, 610O 3, 760G -.8, 880G 0", ty: "130O .35, 210G 0" },
    than: { o: "12 18", up: "bong", sy: "130O .78, 215O 1.06, 300G 1, 430L 1, 475O .92, 520G 1, 540L 1, 605O .79, 755G 1.03, 870G 1", ty: "225L 0, 320O -2.75, 370G -2.75, 440F 0" },
    cham: chamVong(DUR, { T0: 130, T1: 540 }),
  }, { tron: true }),
  ve: {
    outline: net("bong", BONG) + net("than", THAN, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("bong", BONG, 2, 'opacity=".3"') + net("bong", BONG) + net("than", THAN) + mang("cham", CHAM),
    fill: khoet(den("than", THANT) + den("cham", CHAM), mang("bong", KHOI)),
    "fill-duo": mang("bong", KHOI, 2, 'opacity=".4"') + mang("than", THANT) + mang("cham", CHAM),
  },
};
