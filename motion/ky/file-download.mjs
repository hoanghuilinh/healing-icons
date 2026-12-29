import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 9.296V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H9.665", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", TEN = "M17.25 14.75L14.75 17.25L12.25 14.75M14.75 17V12.25";
const HO = netDen("ten", TEN, 4.5), DUR = 900;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi thẳng xuống đáy trang, trang giấy lún nặng theo, góc giấy gập bật hé lên rồi khép lại",
  spec: spec(DUR, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    ten: { o: "14.75 18", tx: "100G -.1, 897L -.1, 899L 0", ty: "190O -2, 230G -2, 370F -.12, 897L -.12, 899L 0", sy: "190O .77, 230G .77, 360F 1.04, 440O .8, 660P 1" },
    than: { o: "9 17", ty: "365L 0, 460O .65, 660G -.2, 800G 0", sy: "365L 1, 460O .92, 660G 1.01, 800G 1", r: "365L 0, 460O 2.6, 660G -.6, 800G 0" },
    ...gap(DUR, "370L 1, 490O .15, 660G 1.08, 800G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("ten", TEN, 2),
    "outline-duo": nenDuo(HO + den("than", "M10.7 14.75H18V18H10.7z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("ten", TEN),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + net("ten", TEN, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + net("ten", TEN),
  },
};
