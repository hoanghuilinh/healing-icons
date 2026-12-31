import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.5013V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H10.892", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H12.5627", L2T = "M7.6667 13H11.6667";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 18.6667L18 20.3333L21 17", DUR = 880;
const HO = den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"), dia = (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t");
// Dấu sát mép 24 nên lúc động giữ lùi vào 0,12: trình duyệt vẽ hình đang chạy nhoè thêm 0,1.
export default {
  y: "Con dấu tích nhấc lên khỏi góc trang rồi đóng mạnh xuống, trang giấy lún nghiêng, góc giấy gập nảy hé lên, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: "380L 0, 470O 4.5, 640G -1, 800G 0" },
    ...gap(DUR, "385L 1, 490O .45, 650G 1.08, 800G 1"),
    dau: { o: "18.6667 18.6667", s: "100O .92, 260G .9, 285L .9, 380F .98, 430O .9, 580G 1", tx: "100G 0, 260G -.16, 877L -.16, 879L 0", ty: "100G 0, 260G -1.6, 285L -1.6, 380F -.16, 877L -.16, 879L 0", r: "100O 8, 260G -20, 285L -20, 380F 0" },
    tich: { o: "18.1333 18.9333", up: "dau", d: "290L 0, 375G .5, 385L .5, 520O 0", s: "380L 1, 520O 1.18, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(2),
    "outline-duo": nenDuo(HO + den("than", "M12 21.8667L11.6267 20.6667H24V24H12z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + dia(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + dia(1),
  },
};
