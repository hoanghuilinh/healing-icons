import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.876V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.169", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H9.422", L2T = "M5.75 9.75H8.75";
const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 14L13.5 15.25L15.75 12.75", DUR = 880;
const HO = den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"), dia = (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t");
// Dấu sát mép 18 nên lúc động giữ lùi vào 0,12: trình duyệt vẽ hình đang chạy nhoè thêm 0,1. Trang nhích trái khi dấu nhấc để hai bên không chạm nhau.
export default {
  y: "Con dấu tích nhấc lên khỏi góc trang rồi đóng mạnh xuống, trang giấy lún nghiêng, góc giấy gập nảy hé lên, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(DUR, {
    than: { o: "9 17", tx: "100G 0, 260G -1.1, 380L -1.1, 640G 0", r: "380L 0, 470O 4.5, 640G -1, 800G 0" },
    ...gap(DUR, "385L 1, 490O .25, 650G 1.08, 800G 1"),
    dau: { o: "14 14", s: "100O .92, 260G .9, 285L .9, 380F .98, 430O .9, 580G 1", tx: "100G 0, 260G -1.1, 285L -1.1, 380F -.12, 877L -.12, 879L 0", ty: "100G 0, 260G -1.2, 285L -1.2, 380F -.12, 877L -.12, 879L 0", r: "100O 8, 260G -20, 285L -20, 380F 0" },
    tich: { o: "13.6 14.2", up: "dau", d: "290L 0, 375G .5, 385L .5, 520O 0", s: "380L 1, 520O 1.18, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(2),
    "outline-duo": nenDuo(HO + den("than", "M9 16.4L8.72 15.5H18V18H9z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + dia(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + dia(1),
  },
};
