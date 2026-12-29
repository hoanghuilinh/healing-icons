import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.8254V6.665C15.25 6.4 15.145 6.145 14.957 5.958L11.043 2.044C10.855 1.856 10.601 1.751 10.336 1.751H4.75C3.645 1.751 2.75 2.647 2.75 3.751V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.8921", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25";
const DAU = "M14.5 13a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3Z", VAI = "M16.6011 18H12.399C11.9923 18 11.6085 17.8013 11.3717 17.4683C11.1393 17.1407 11.0787 16.7207 11.2096 16.3453C11.6979 14.943 13.0201 14.0001 14.5001 14.0001C15.9801 14.0001 17.3023 14.943 17.7911 16.3458C17.9215 16.7208 17.8609 17.1407 17.6285 17.4684C17.3917 17.8014 17.0078 18 16.6011 18Z";
// Khe 0,9 đi theo đầu, như clipboard-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const QUANH = "M12.1 11.5a2.4 2.4 0 0 0 4.8 0z";
const nguoi = (c) => khoet(den("dau", QUANH), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
// Khoảng hở 1,5 quanh người: đi theo đầu và vai, cộng góc khuyết đi theo trang (nhỏ hơn 0,15).
const vien = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`), HO = vien("dau", DAU, 3) + vien("vai", VAI, 3) + vien("than", DAU, 2.7) + vien("than", VAI, 2.7), DUR = 840;
// Vai chạm đáy khung 18 nên lúc động giữ lùi vào 0,12.
export default {
  y: "Người ở góc trang rụt vai cúi đầu rồi ngẩng phắt lên, vai hạ xuống, trang giấy bị đầu hích ngả ra và góc giấy gập hé lên rồi khép lại",
  spec: spec(DUR, {
    dau: { o: "14.5 11.5", ty: "175O 1.1, 235L 1.1, 400G -.9, 590G .12, 740G 0", tx: "175O -.35, 235L -.35, 400G .1, 590G 0" },
    vai: { o: "14.5 18", sy: "20L 1, 175O 1.04, 235L 1.04, 400G .86, 590G 1.03, 740G 1", sx: "175O .95, 235L .95, 400G 1.04, 590G .99, 740G 1", tx: "235L 0, 400G -.2, 590G 0", ty: `2L -.12, 45G -.34, 640L -.34, 790G -.12, ${DUR - 1.4}L -.12, ${DUR - 0.7}L 0` },
    than: { o: "9 17", r: "335L 0, 445O -5, 620G 1, 770G 0" },
    ...gap(DUR, "340L 1, 460O .45, 635G 1.08, 770G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + nguoi(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + nguoi(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + nguoi(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + nguoi(1),
  },
};
