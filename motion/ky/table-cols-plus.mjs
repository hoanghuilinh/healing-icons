import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
// Dùng chung cho họ table-cols-*: bảng hai cột, đường kẻ dọc ("ke") trượt trong khung ("than").
const VUONG = "M17.6667 2.6667H6.3333C4.3107 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z";
const NEN = "M17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.86 3.6667 6.3333V17.6667C3.6667 19.14 4.86 20.3333 6.3333 20.3333H17.6667Z", KE = "M12 3.6667V20.3333";
// Cung góc bán kính 2 vẽ bằng Bezier dài 3,1406. Khung lúc động dài thêm THEM ở cuối cạnh đáy, d rút lại đúng chỗ chân đường kẻ.
const THEM = 3.4667, vien = (y, them = 0) => `M20.3333 ${y}V6.3333C20.3333 4.86 19.14 3.6667 17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.86 3.6667 6.3333V17.6667C3.6667 19.14 4.86 20.3333 6.3333 20.3333H${12 + them}`;
/** Đổi hình nghỉ sang hình động trong 2 ms đầu, trả lại ở 2 ms cuối; hình mới hiện đủ rồi hình cũ mới tắt nên không có khung nào nhạt đi. */
export const doiHinh = (dur) => ({ nghi: `0L 1, .8L 1, 1.6L 0, ${dur - 2.1}L 0, ${dur - 1.4}L 1`, dong: `0L 0, .8L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` });
/** moc: [lúc, đường cong, đường kẻ dời ngang (dương là sang phải, tối đa 2,6)]; y: chỗ dứt của cạnh phải. Cạnh đáy dài ngắn theo chân đường kẻ. */
export const keDoc = (dur, y, moc) => {
  const dai = y - 4.75 + 11.3333 + 11.3333 + 4.25 + THEM + 4 * 3.1406, op = doiHinh(dur);
  return {
    ke: { o: "12 12", up: "than", tx: ghi(moc, (x) => x) },
    yen: { o: "12 12", up: "than", op: op.nghi },
    vien: { o: "12 12", up: "than", d: ghi([[0, "L", 0], ...moc], (x) => (THEM - x) / dai), op: op.dong },
  };
};
/** Bốn style. y: chỗ dứt cạnh phải; phai, phaiD: cột phải của Fill và Fill Duo đã khuyết chỗ dấu, kéo dài sang trái tới x = 5; ho: khoảng hở đi theo dấu; dau(màu). */
export const haiCot = ({ y, phai, phaiD, ho }, dau) => {
  const ve = net("ke", KE) + net("yen", vien(y)) + net("vien", vien(y, THEM), 1, AN);
  const boPhai = (x) => den("ke", `M${x} -12H53.3333V40H${x}z`), boTrai = (x) => den("ke", `M${x} -12H-40V40H${x}z`);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(boPhai(12), mang("than", NEN, 2, 'opacity=".3"')) + ve + dau(1),
    fill: khoet(boPhai(11) + ho, mang("than", VUONG), "a") + khoet(boTrai(13) + ho, mang("than", phai), "b") + dau(2),
    "fill-duo": khoet(boPhai(12) + ho, mang("than", VUONG), "a") + khoet(boTrai(12) + ho, mang("than", phaiD, 2, 'opacity=".4"'), "b") + dau(1),
  };
};
const CONG = "M19 15.6667V22.3333M22.3333 19H15.6667", DUR = 880;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng, đẩy đường kẻ dọc dạt sang trái chừa chỗ cho cột mới, rồi đường kẻ trượt về",
  spec: spec(DUR, {
    dau: { o: "19 19", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "180L 0, 420S -.2, 460L -.2, 610G 0", ty: "180L 0, 420S -.2, 460L -.2, 610G 0", s: "150O .84, 180L .84, 300F 1.13, 340O 1.17, 430G 1.08, 460L 1.08, 610G .97, 750G 1" },
    than: { o: "4 20.6667", tx: "250L 0, 430S -.6667, 465L -.6667, 630G .1333, 770G 0", r: "250L 0, 430S -1.5, 465L -1.5, 630G .3, 770G 0" },
    ...keDoc(DUR, 12, [[235, "L", 0], [430, "S", -2.9333], [465, "L", -2.9333], [640, "G", 0.24], [780, "G", 0]]),
  }, { tron: true }),
  ve: haiCot({
    y: 12,
    // Fill: chân cột phải thu chéo ra xa dấu, để lúc đường kẻ đi ngang không lòi một dải mảnh.
    phai: "M17.6667 2.6667H6.6667V21.3333H11.8667C11.8667 20 12.2667 18.8 13 17.6547C13.4947 16.6787 14.4987 16 15.6667 16H16V15.6667C16 14.012 17.3453 12.6667 19 12.6667C19.9467 12.6667 20.7827 13.116 21.3333 13.804V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z",
    phaiD: "M17.6667 2.6667H6.6667V21.3333H13.8053C13.1173 20.7827 12.6667 19.9467 12.6667 19C12.6667 17.3453 14.0133 16 15.6667 16H16V15.6667C16 14.012 17.3467 12.6667 19 12.6667C19.9467 12.6667 20.7827 13.116 21.3333 13.804V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z",
    ho: netDen("dau", CONG, 5.68),
  }, (c) => net("dau", CONG, c)),
};
