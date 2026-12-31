import { spec, net, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 12.3333V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H9.2228", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2D = "M7.6667 13H12.5034";
const M1 = "M16 22.3333H15.3333C14.0447 22.3333 13 21.2887 13 20V18.6667C13 17.378 14.0447 16.3333 15.3333 16.3333H16", M2 = "M20 22.3333H20.6667C21.9553 22.3333 23 21.2887 23 20V18.6667C23 17.378 21.9553 16.3333 20.6667 16.3333H20";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M16.3333 19.3333H18.5333", G2 = "M17.4667 19.3333H19.6667", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Khoảng hở 1,5: một phần đi theo trang (góc khuyết vốn có, nhỏ hơn 0,15 để hai mép không chồng khít), mỗi nửa còn lại đi theo mắt xích của nó.
const N1 = "M18.6667 13.3333H15.3333C12.3878 13.3333 10 15.7212 10 18.6667V20C10 22.9333 12.3867 25.3333 15.3333 25.3333H18.6667z", N2 = "M17.3333 13.3333H20.6667C23.6 13.3333 26 15.72 26 18.6667V20C26 22.9333 23.6 25.3333 20.6667 25.3333H17.3333z";
const CHO = den("than", N1) + den("than", N2), CHOH = den("than", "M15.3333 13.5333H20.6667V25.1333H15.3333A5.1333 5.1333 0 0 1 10.2 20V18.6667A5.1333 5.1333 0 0 1 15.3333 13.5333Z"), HO = CHOH + den("m1", N1) + den("m2", N2);
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, mắt trong giật trang giấy ngả đi, góc giấy gập hé lên",
  spec: spec(860, {
    xich: { o: "18 19.3333", r: "160O 7, 335F -12, 460L -11, 630G 2, 770G 0", tx: "160O 0, 335F -.2667, 460L -.2667, 630G -.1333, 857L -.1333, 859L 0", ty: "160O 0, 335F -.4267, 460L -.4267, 630G 0" },
    m1: { o: "14.6667 19.3333", up: "xich", tx: "160O .36, 335F -1.1333, 460L -1.0667, 630G .16, 770G 0" },
    m2: { o: "21.3333 19.3333", up: "xich", tx: "160O -.36, 335F .0667, 460L .0667, 630G -.16, 770G 0" },
    t1: { o: "17.3333 19.3333", up: "xich", tx: "160O .1333, 335F -.9333, 460L -.88, 630G .1333, 770G 0" },
    t2: { o: "18.6667 19.3333", up: "xich", tx: "160O -.1333, 335F .0533, 460L .0533, 630G 0" },
    than: { o: "12 22.6667", r: "325L 0, 440O -5.5, 480L -5.5, 640G 1, 780G 0", tx: "325L 0, 440O -.4667, 480L -.4667, 640G 0" },
    ...gap(860, "340L 1, 455O .43, 630G 1.08, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + xich(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2D) + xich(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + xich(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + khoet(CHO, net("than", L2), "c") + xich(1),
  },
};
