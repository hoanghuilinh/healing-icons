import { spec, net, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 9.25V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.9171", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2D = "M5.75 9.75H9.37757";
const M1 = "M12 16.75H11.5C10.5335 16.75 9.75 15.9665 9.75 15V14C9.75 13.0335 10.5335 12.25 11.5 12.25H12", M2 = "M15 16.75H15.5C16.4665 16.75 17.25 15.9665 17.25 15V14C17.25 13.0335 16.4665 12.25 15.5 12.25H15";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M12.25 14.5H13.9", G2 = "M13.1 14.5H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Khoảng hở 1,5: một phần đi theo trang (góc khuyết vốn có, nhỏ hơn 0,15 để hai mép không chồng khít), mỗi nửa còn lại đi theo mắt xích của nó.
const N1 = "M14 10H11.5C9.29086 10 7.5 11.7909 7.5 14V15C7.5 17.2 9.29 19 11.5 19H14z", N2 = "M13 10H15.5C17.7 10 19.5 11.79 19.5 14V15C19.5 17.2 17.7 19 15.5 19H13z";
const CHO = den("than", N1) + den("than", N2), CHOH = den("than", "M11.5 10.15H15.5V18.85H11.5A3.85 3.85 0 0 1 7.65 15V14A3.85 3.85 0 0 1 11.5 10.15Z"), HO = CHOH + den("m1", N1) + den("m2", N2);
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, mắt trong giật trang giấy ngả đi, góc giấy gập hé lên",
  spec: spec(860, {
    xich: { o: "13.5 14.5", r: "160O 7, 335F -12, 460L -11, 630G 2, 770G 0", tx: "160O 0, 335F -.2, 460L -.2, 630G -.1, 857L -.1, 859L 0", ty: "160O 0, 335F -.32, 460L -.32, 630G 0" },
    m1: { o: "11 14.5", up: "xich", tx: "160O .27, 335F -.85, 460L -.8, 630G .12, 770G 0" },
    m2: { o: "16 14.5", up: "xich", tx: "160O -.27, 335F .05, 460L .05, 630G -.12, 770G 0" },
    t1: { o: "13 14.5", up: "xich", tx: "160O .1, 335F -.7, 460L -.66, 630G .1, 770G 0" },
    t2: { o: "14 14.5", up: "xich", tx: "160O -.1, 335F .04, 460L .04, 630G 0" },
    than: { o: "9 17", r: "325L 0, 440O -5.5, 480L -5.5, 640G 1, 780G 0", tx: "325L 0, 440O -.35, 480L -.35, 640G 0" },
    ...gap(860, "340L 1, 455O .43, 630G 1.08, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + xich(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2D) + xich(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + xich(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + khoet(CHO, net("than", L2), "c") + xich(1),
  },
};
