import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.4339V8.8867C20.3333 8.5333 20.1933 8.1933 19.9427 7.944L14.724 2.7253C14.4733 2.4747 14.1347 2.3347 13.7813 2.3347H6.3333C4.86 2.3347 3.6667 3.5293 3.6667 5.0013V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H11.8561", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
const DAU = "M19.3333 17.3333a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z", VAI = "M22.1348 24H16.532C15.9897 24 15.478 23.7351 15.1623 23.2911C14.8524 22.8543 14.7716 22.2943 14.9461 21.7937C15.5972 19.924 17.3601 18.6668 19.3335 18.6668C21.3068 18.6668 23.0697 19.924 23.7215 21.7944C23.8953 22.2944 23.8145 22.8543 23.5047 23.2912C23.1889 23.7352 22.6771 24 22.1348 24Z";
// Khe 0,9 đi theo đầu, như clipboard-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const QUANH = "M16.1333 15.3333a3.2 3.2 0 0 0 6.4 0z";
const nguoi = (c) => khoet(den("dau", QUANH), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
// Khoảng hở 1,5 quanh người: đi theo đầu và vai, cộng góc khuyết đi theo trang (nhỏ hơn 0,15).
const vien = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`), HO = vien("dau", DAU, 4) + vien("vai", VAI, 4) + vien("than", DAU, 3.6) + vien("than", VAI, 3.6), DUR = 840;
// Vai chạm đáy khung 24 nên lúc động giữ lùi vào 0,12.
export default {
  y: "Người ở góc trang rụt vai cúi đầu rồi ngẩng phắt lên, vai hạ xuống, trang giấy bị đầu hích ngả ra và góc giấy gập hé lên rồi khép lại",
  spec: spec(DUR, {
    dau: { o: "19.3333 15.3333", ty: "175O 1.4667, 235L 1.4667, 400G -1.2, 590G .16, 740G 0", tx: "175O -.4667, 235L -.4667, 400G .1333, 590G 0" },
    vai: { o: "19.3333 24", sy: "20L 1, 175O 1.04, 235L 1.04, 400G .86, 590G 1.03, 740G 1", sx: "175O .95, 235L .95, 400G 1.04, 590G .99, 740G 1", tx: "235L 0, 400G -.2667, 590G 0", ty: `2L -.16, 45G -.4533, 640L -.4533, 790G -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0` },
    than: { o: "12 22.6667", r: "335L 0, 445O -5, 620G 1, 770G 0" },
    ...gap(DUR, "340L 1, 460O .45, 635G 1.08, 770G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + nguoi(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + nguoi(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + nguoi(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + nguoi(1),
  },
};
