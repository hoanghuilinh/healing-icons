import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 12.3947V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H12.8867", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", TEN = "M23 19.6667L19.6667 23L16.3333 19.6667M19.6667 22.6667V16.3333";
const HO = netDen("ten", TEN, 6), DUR = 900;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi thẳng xuống đáy trang, trang giấy lún nặng theo, góc giấy gập bật hé lên rồi khép lại",
  spec: spec(DUR, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,1 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    ten: { o: "19.6667 24", tx: "100G -.1333, 897L -.1333, 899L 0", ty: "190O -2.6667, 230G -2.6667, 370F -.16, 897L -.16, 899L 0", sy: "190O .8, 230G .8, 360F 1.04, 440O .8, 660P 1" },
    than: { o: "12 22.6667", ty: "365L 0, 460O .5333, 660G -.16, 800G 0", sy: "365L 1, 460O .95, 660G 1.01, 800G 1", r: "365L 0, 460O 2, 660G -.6, 800G 0" },
    ...gap(DUR, "370L 1, 490O .45, 660G 1.08, 800G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("ten", TEN, 2),
    "outline-duo": nenDuo(HO + den("than", "M14.2667 19.6667H24V24H14.2667z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("ten", TEN),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + net("ten", TEN, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + net("ten", TEN),
  },
};
