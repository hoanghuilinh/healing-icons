import { spec, net, mang, mo } from "./_dung.mjs";
// Mỗi mũi tên gồm đầu và cung; cung vẽ từ đuôi tới đầu nên d âm là rút đuôi.
const DAU1 = "M17 11.3333L20 14.3333L23 11.3333", CUNG1 = "M6.0084 6.2075C7.5233 4.6473 9.6488 3.6667 12 3.6667C16.6027 3.6667 20.3333 7.4 20.3333 12C20.3333 12.7733 20.228 13.52 20.032 14.2267";
const DAU2 = "M7 12.6667L4 9.6667L1 12.6667", CUNG2 = "M17.9933 17.7933C16.4783 19.3635 14.3521 20.3333 12 20.3333C7.3973 20.3333 3.6667 16.6 3.6667 12C3.6667 11.2 3.7787 10.44 3.9867 9.7067";
const mot = (c) => net("cung1", CUNG1, c) + net("dau1", DAU1, c), hai = (c) => net("cung2", CUNG2, c) + net("dau2", DAU2, c);
// Đầu mũi tên cách tâm 9,02 nên lúc quay phải thu nhẹ cả vòng; giữ lùi vào 0,07 tới sát cuối để nét làm tròn của trình duyệt không lem ra ngoài khung.
// Rê chuột lại thì chạy nốt lượt: nối ngang làm hai mũi tên quay về hai phía và đè lên nhau.
const S = "140O .93, 700S .955, 940G .992, 998.3L .992, 999.1L 1", o = "12 12";
const r1 = "140O -26, 690S 370, 850G 358.8, 960G 360", r2 = "140O -20, 160L -20, 715S 370, 860G 358.8, 960G 360", d = "140O -.36, 420L -.36, 715S 0";
export default {
  y: "Hai mũi tên lùi lại rút đuôi lấy đà, đuổi nhau quay trọn một vòng, đuôi dài ra bắt kịp, quá một chút rồi khớp chỗ",
  spec: spec(1000, {
    dau1: { o, r: r1, s: S }, cung1: { o, r: r1, s: S, d },
    dau2: { o, r: r2, s: S }, cung2: { o, r: r2, s: S, d },
    nen: { o, s: S },
  }, { tron: true }),
  ve: {
    outline: hai(2) + mot(1),
    "outline-duo": mang("nen", "M12 20.3333C16.6024 20.3333 20.3333 16.6 20.3333 12C20.3333 7.4 16.6024 3.6667 12 3.6667C7.3976 3.6667 3.6667 7.4 3.6667 12C3.6667 16.6 7.3976 20.3333 12 20.3333Z", 2, 'opacity=".3"') + hai(1) + mot(1),
    fill: hai(2) + mot(1),
    "fill-duo": mo(0.4, hai(2)) + mot(1),
  },
};
