import { spec, net, mang } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.8757V6.665C15.25 6.3999 15.145 6.145 14.957 5.958L11.043 2.0439C10.855 1.8559 10.601 1.7509 10.336 1.7509H4.75C3.645 1.7509 2.75 2.6469 2.75 3.7509V14.2499C2.75 15.3539 3.645 16.2499 4.75 16.2499H8.25", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2T = "M5.75 9.75H9.5";
const CANG = "M12.75 13.75V12.25C12.75 11.422 13.422 10.75 14.25 10.75C15.078 10.75 15.75 11.422 15.75 12.25V13.75", KHOA = "M16.25 13.75H12.25C11.698 13.75 11.25 14.198 11.25 14.75V16.25C11.25 16.802 11.698 17.25 12.25 17.25H16.25C16.802 17.25 17.25 16.802 17.25 16.25V14.75C17.25 14.198 16.802 13.75 16.25 13.75Z";
const KHOAT = "M12.25 13H16.25A1.75 1.75 0 0 1 18 14.75V16.25A1.75 1.75 0 0 1 16.25 18H12.25A1.75 1.75 0 0 1 10.5 16.25V14.75A1.75 1.75 0 0 1 12.25 13Z";
// Khoảng hở 1,5 quanh ổ khoá: góc khuyết vốn có đi theo trang (nhỏ hơn 0,15 để hai mép không chồng khít), phần còn lại đi theo càng và thân khoá.
const vien = (p, d, w = 4.5) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const HO = vien("than", CANG, 4.2) + vien("than", KHOA, 4.2) + vien("cang", CANG) + vien("khoa", KHOA);
export default {
  y: "Càng khoá bật mở rồi sập mạnh xuống khoá lại, cú sập làm trang giấy lún nghiêng, góc giấy gập nảy hé lên",
  spec: spec(900, {
    // Dấu sát mép 18 nên lúc động giữ lùi vào 0,1 đến 0,4.
    khoa: { o: "14.25 18", tx: "2L -.1, 60G -.22, 770G -.22, 860G -.1, 897L -.1, 899L 0", ty: "2L -.1, 40G -.3, 150L -.3, 220G -.13, 410L -.13, 510F -.35, 580O -.42, 740G -.35, 860G -.1, 897L -.1, 899L 0", sy: "130O .87, 290O 1, 510L 1, 580O .85, 740P 1" },
    cang: { o: "15.75 13.75", up: "khoa", r: "120G 0, 310O 45.5, 410L 45.5, 510F 0" },
    than: { o: "9 17", r: "508L 0, 600O 5, 740G -1, 850G 0" },
    ...gap(900, "512L 1, 610O .45, 750G 1.08, 850G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": nenDuo(HO) + mang("khoa", KHOA, 2, 'opacity=".3"') + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("cang", CANG) + net("khoa", KHOA),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
