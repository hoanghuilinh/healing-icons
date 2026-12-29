import { spec, net, mang, mo } from "./_dung.mjs";
// Mỗi mũi tên gồm đầu và cung; cung vẽ từ đuôi tới đầu nên d âm là rút đuôi.
const DAU1 = "M12.75 8.5L15 10.75L17.25 8.5", CUNG1 = "M4.5063 4.65564C5.6425 3.48544 7.2366 2.75 9 2.75C12.452 2.75 15.25 5.55 15.25 9C15.25 9.58 15.171 10.14 15.024 10.67";
const DAU2 = "M5.25 9.5L3 7.25L0.75 9.5", CUNG2 = "M13.495 13.345C12.3587 14.5226 10.7641 15.25 9 15.25C5.548 15.25 2.75 12.45 2.75 9C2.75 8.4 2.834 7.83003 2.99 7.28003";
const mot = (c) => net("cung1", CUNG1, c) + net("dau1", DAU1, c), hai = (c) => net("cung2", CUNG2, c) + net("dau2", DAU2, c);
// Đầu mũi tên cách tâm 9,02 nên lúc quay phải thu nhẹ cả vòng; giữ lùi vào 0,07 tới sát cuối để nét làm tròn của trình duyệt không lem ra ngoài khung.
// Rê chuột lại thì chạy nốt lượt: nối ngang làm hai mũi tên quay về hai phía và đè lên nhau.
const S = "140O .93, 700S .955, 940G .992, 998.3L .992, 999.1L 1", o = "9 9";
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
    "outline-duo": mang("nen", "M9 15.25C12.4518 15.25 15.25 12.45 15.25 9C15.25 5.55 12.4518 2.75 9 2.75C5.5482 2.75 2.75 5.55 2.75 9C2.75 12.45 5.5482 15.25 9 15.25Z", 2, 'opacity=".3"') + hai(1) + mot(1),
    fill: hai(2) + mot(1),
    "fill-duo": mo(0.4, hai(2)) + mot(1),
  },
};
