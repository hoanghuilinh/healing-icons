import { spec, net, mang } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.5009V8.8867C20.3333 8.5332 20.1933 8.1933 19.9427 7.944L14.724 2.7252C14.4733 2.4745 14.1347 2.3345 13.7813 2.3345H6.3333C4.86 2.3345 3.6667 3.5292 3.6667 5.0012V18.9999C3.6667 20.4719 4.86 21.6665 6.3333 21.6665H11", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2T = "M7.6667 13H12.6667";
const CANG = "M17 18.3333V16.3333C17 15.2293 17.896 14.3333 19 14.3333C20.104 14.3333 21 15.2293 21 16.3333V18.3333", KHOA = "M21.6667 18.3333H16.3333C15.5973 18.3333 15 18.9307 15 19.6667V21.6667C15 22.4027 15.5973 23 16.3333 23H21.6667C22.4027 23 23 22.4027 23 21.6667V19.6667C23 18.9307 22.4027 18.3333 21.6667 18.3333Z";
const KHOAT = "M16.3333 17.3333H21.6667A2.3333 2.3333 0 0 1 24 19.6667V21.6667A2.3333 2.3333 0 0 1 21.6667 24H16.3333A2.3333 2.3333 0 0 1 14 21.6667V19.6667A2.3333 2.3333 0 0 1 16.3333 17.3333Z";
// Khoảng hở 1,5 quanh ổ khoá: góc khuyết vốn có đi theo trang (nhỏ hơn 0,15 để hai mép không chồng khít), phần còn lại đi theo càng và thân khoá.
const vien = (p, d, w = 6) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const HO = vien("than", CANG, 5.6) + vien("than", KHOA, 5.6) + vien("cang", CANG) + vien("khoa", KHOA);
export default {
  y: "Càng khoá bật mở rồi sập mạnh xuống khoá lại, cú sập làm trang giấy lún nghiêng, góc giấy gập nảy hé lên",
  spec: spec(900, {
    // Dấu sát mép 24 nên lúc động giữ lùi vào 0,1 đến 0,4.
    khoa: { o: "19 24", tx: "2L -.1333, 60G -.2933, 770G -.2933, 860G -.1333, 897L -.1333, 899L 0", ty: "2L -.1333, 40G -.4, 150L -.4, 220G -.1733, 410L -.1733, 510F -.4667, 580O -.56, 740G -.4667, 860G -.1333, 897L -.1333, 899L 0", sy: "130O .87, 290O 1, 510L 1, 580O .85, 740P 1" },
    cang: { o: "21 18.3333", up: "khoa", r: "120G 0, 310O 45.5, 410L 45.5, 510F 0" },
    than: { o: "12 22.6667", r: "508L 0, 600O 5, 740G -1, 850G 0" },
    ...gap(900, "512L 1, 610O .45, 750G 1.08, 850G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": nenDuo(HO) + mang("khoa", KHOA, 2, 'opacity=".3"') + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("cang", CANG) + net("khoa", KHOA),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
