import { spec, net, mang, khoet } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { dauTru } from "./filter-minus.mjs";
import { quay } from "./circle-dashed-clock.mjs";
// ---- Mặt đồng hồ khuyết góc dưới phải, dùng chung cho clock-*: vỏ ("vo"), kim phút ("phut") và kim giờ ("gio") gắn ở tâm 9 9, khai up: "vo". ----
const PHUT = "M9 9V4.75", GIO = "M9 9L5.75 11.25", kim = (c, phut = "phut") => net("gio", GIO, c) + net(phut, PHUT, c);
const DIA = "M9 1a8 8 0 1 0 0 16a8 8 0 1 0 0-16";
/** Bốn style. vien: cung vỏ hở của SVG gốc outline; nen: mảng nền của SVG gốc outline-duo; ho: khoảng hở 1,5 quanh dấu, đi theo dấu (chuỗi hình đen); hoNen: như ho nhưng hẹp hơn một chút vì nền đã khuyết sẵn; phutTo: tên bộ phận riêng cho kim phút ở ba bản có khoảng hở (Outline Duo, Fill, Fill Duo), khi kim phải ngắn lại để không chạm khoảng hở; dau(màu, style): hình dấu. */
export const matDongHo = ({ vien, nen, ho, hoNen = ho, phutTo = "phut" }, dau) => ({
  outline: net("vo", vien) + kim(2) + dau(2, "outline"),
  "outline-duo": khoet(hoNen, mang("vo", nen, 2, 'opacity=".3"'), "n") + net("vo", vien) + kim(1, phutTo) + dau(1, "outline-duo"),
  fill: khoet(ho + netDen("gio", GIO) + netDen(phutTo, PHUT), mang("vo", DIA), "f") + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("vo", DIA, 2, 'opacity=".4"'), "d") + kim(1, phutTo) + dau(1, "fill-duo"),
});

// ---- clock-minus ----
const DUR = 900, T = 325;
const D = dauTru(DUR, 13.75, [[0, "L", 11.25, 16.25], [165, "G", 14.2, 16.8], [210, "L", 14.2, 16.8], [T, "F", 10.3, 16.8], [T + 105, "O", 8.9, 16.95], [T + 145, "L", 8.9, 16.95], [645, "G", 11.5, 16.15], [780, "G", 11.25, 16.25]]);
const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), KIM = quay([[0, 0], [T, 0, em], [T + 205, -84, em], [T + 220, -84, em], [735, 9, muot], [860, 0, muot]]);
const YEN = "M16.25 13.75H11.25";
export default {
  y: "Dấu trừ co ngắn lùi ra rồi phóng dài thọc vào mặt đồng hồ, vỏ bị đẩy dạt sang trái, kim phút bị hất lùi ngược chiều gần một góc tư rồi bật về 12 giờ",
  spec: spec(DUR, {
    ...D.bp,
    vo: { o: "9 9", tx: `${T}L 0, ${T + 110}O -.8, ${T + 145}L -.8, 640G .15, 780G 0`, ty: `${T}L 0, ${T + 110}O .2, ${T + 145}L .2, 640G 0` },
    phut: khung(DUR, "9 9", "vo", (t) => ({ r: KIM(t) })),
    gio: { o: "9 9", up: "vo" },
  }, { tron: true }),
  ve: matDongHo({
    vien: "M16.0117 10.75C16.1531 10.1873 16.25 9.6067 16.25 9C16.25 4.9958 13.004 1.75 9 1.75C4.996 1.75 1.75 4.9958 1.75 9C1.75 13.0042 4.996 16.25 9 16.25C9.1871 16.25 9.37049 16.2361 9.55389 16.2222",
    nen: "M9 13.75C9 12.5093 10.0093 11.5 11.25 11.5H16.0075C16.2947 10.7197 16.25 9.8799 16.25 9C16.25 4.9958 13.0041 1.75 9 1.75C4.9959 1.75 1.75 4.9958 1.75 9C1.75 13.0042 4.996 16.25 9 16.25C9.2982 16.25 9.98793 16.4491 9.98793 15.6211C9.39248 15.2189 9 14.5223 9 13.75Z",
    ho: netDen("yen", YEN, 4.5) + D.ho, hoNen: netDen("yen", YEN, 4.2) + D.ho,
  }, D.ve),
};
