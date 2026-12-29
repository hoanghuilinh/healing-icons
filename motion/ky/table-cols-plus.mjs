import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
// Dùng chung cho họ table-cols-*: bảng hai cột, đường kẻ dọc ("ke") trượt trong khung ("than").
const VUONG = "M13.25 2H4.75C3.233 2 2 3.233 2 4.75V13.25C2 14.767 3.233 16 4.75 16H13.25C14.767 16 16 14.767 16 13.25V4.75C16 3.233 14.767 2 13.25 2Z";
const NEN = "M13.25 2.75H4.75C3.645 2.75 2.75 3.645 2.75 4.75V13.25C2.75 14.355 3.645 15.25 4.75 15.25H13.25Z", KE = "M9 2.75V15.25";
// Cung góc bán kính 2 vẽ bằng Bezier dài 3,1406. Khung lúc động dài thêm THEM ở cuối cạnh đáy, d rút lại đúng chỗ chân đường kẻ.
const THEM = 2.6, vien = (y, them = 0) => `M15.25 ${y}V4.75C15.25 3.645 14.355 2.75 13.25 2.75H4.75C3.645 2.75 2.75 3.645 2.75 4.75V13.25C2.75 14.355 3.645 15.25 4.75 15.25H${9 + them}`;
/** Đổi hình nghỉ sang hình động trong 2 ms đầu, trả lại ở 2 ms cuối; hình mới hiện đủ rồi hình cũ mới tắt nên không có khung nào nhạt đi. */
export const doiHinh = (dur) => ({ nghi: `0L 1, .8L 1, 1.6L 0, ${dur - 2.1}L 0, ${dur - 1.4}L 1`, dong: `0L 0, .8L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` });
/** moc: [lúc, đường cong, đường kẻ dời ngang (dương là sang phải, tối đa 2,6)]; y: chỗ dứt của cạnh phải. Cạnh đáy dài ngắn theo chân đường kẻ. */
export const keDoc = (dur, y, moc) => {
  const dai = y - 4.75 + 8.5 + 8.5 + 4.25 + THEM + 3 * 3.1406, op = doiHinh(dur);
  return {
    ke: { o: "9 9", up: "than", tx: ghi(moc, (x) => x) },
    yen: { o: "9 9", up: "than", op: op.nghi },
    vien: { o: "9 9", up: "than", d: ghi([[0, "L", 0], ...moc], (x) => (THEM - x) / dai), op: op.dong },
  };
};
/** Bốn style. y: chỗ dứt cạnh phải; phai, phaiD: cột phải của Fill và Fill Duo đã khuyết chỗ dấu, kéo dài sang trái tới x = 5; ho: khoảng hở đi theo dấu; dau(màu). */
export const haiCot = ({ y, phai, phaiD, ho }, dau) => {
  const ve = net("ke", KE) + net("yen", vien(y)) + net("vien", vien(y, THEM), 1, AN);
  const boPhai = (x) => den("ke", `M${x} -9H40V30H${x}z`), boTrai = (x) => den("ke", `M${x} -9H-30V30H${x}z`);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(boPhai(9), mang("than", NEN, 2, 'opacity=".3"')) + ve + dau(1),
    fill: khoet(boPhai(8.25) + ho, mang("than", VUONG), "a") + khoet(boTrai(9.75) + ho, mang("than", phai), "b") + dau(2),
    "fill-duo": khoet(boPhai(9) + ho, mang("than", VUONG), "a") + khoet(boTrai(9) + ho, mang("than", phaiD, 2, 'opacity=".4"'), "b") + dau(1),
  };
};
const CONG = "M14.25 11.75V16.75M16.75 14.25H11.75", DUR = 880;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng, đẩy đường kẻ dọc dạt sang trái chừa chỗ cho cột mới, rồi đường kẻ trượt về",
  spec: spec(DUR, {
    dau: { o: "14.25 14.25", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "180L 0, 420S -.15, 460L -.15, 610G 0", ty: "180L 0, 420S -.15, 460L -.15, 610G 0", s: "150O .84, 180L .84, 300F 1.13, 340O 1.17, 430G 1.08, 460L 1.08, 610G .97, 750G 1" },
    than: { o: "3 15.5", tx: "250L 0, 430S -.5, 465L -.5, 630G .1, 770G 0", r: "250L 0, 430S -1.5, 465L -1.5, 630G .3, 770G 0" },
    ...keDoc(DUR, 9, [[235, "L", 0], [430, "S", -2.2], [465, "L", -2.2], [640, "G", 0.18], [780, "G", 0]]),
  }, { tron: true }),
  ve: haiCot({
    y: 9,
    // Fill: chân cột phải thu chéo ra xa dấu, để lúc đường kẻ đi ngang không lòi một dải mảnh.
    phai: "M13.25 2H5V16H8.9C8.9 15 9.2 14.1 9.75 13.241C10.121 12.509 10.874 12 11.75 12H12V11.75C12 10.509 13.009 9.5 14.25 9.5C14.96 9.5 15.587 9.837 16 10.353V4.75C16 3.233 14.767 2 13.25 2Z",
    phaiD: "M13.25 2H5V16H10.354C9.838 15.587 9.5 14.96 9.5 14.25C9.5 13.009 10.51 12 11.75 12H12V11.75C12 10.509 13.01 9.5 14.25 9.5C14.96 9.5 15.587 9.837 16 10.353V4.75C16 3.233 14.767 2 13.25 2Z",
    ho: netDen("dau", CONG, 4.26),
  }, (c) => net("dau", CONG, c)),
};
