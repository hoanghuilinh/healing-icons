import { spec, net, mang, khoet } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { dauTru } from "./filter-minus.mjs";
import { quay } from "./circle-dashed-clock.mjs";
// ---- Mặt đồng hồ khuyết góc dưới phải, dùng chung cho clock-*: vỏ ("vo"), kim phút ("phut") và kim giờ ("gio") gắn ở tâm 9 9, khai up: "vo". ----
const PHUT = "M12 12V6.3333", GIO = "M12 12L7.6667 15", kim = (c, phut = "phut") => net("gio", GIO, c) + net(phut, PHUT, c);
const DIA = "M12 1.3333a10.6666 10.6666 0 1 0 0 21.3333a10.6666 10.6666 0 1 0 0-21.3333";
/** Bốn style. vien: cung vỏ hở của SVG gốc outline; nen: mảng nền của SVG gốc outline-duo; ho: khoảng hở 1,5 quanh dấu, đi theo dấu (chuỗi hình đen); hoNen: như ho nhưng hẹp hơn một chút vì nền đã khuyết sẵn; phutTo: tên bộ phận riêng cho kim phút ở ba bản có khoảng hở (Outline Duo, Fill, Fill Duo), khi kim phải ngắn lại để không chạm khoảng hở; dau(màu, style): hình dấu. */
export const matDongHo = ({ vien, nen, ho, hoNen = ho, phutTo = "phut" }, dau) => ({
  outline: net("vo", vien) + kim(2) + dau(2, "outline"),
  "outline-duo": khoet(hoNen, mang("vo", nen, 2, 'opacity=".3"'), "n") + net("vo", vien) + kim(1, phutTo) + dau(1, "outline-duo"),
  fill: khoet(ho + netDen("gio", GIO) + netDen(phutTo, PHUT), mang("vo", DIA), "f") + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("vo", DIA, 2, 'opacity=".4"'), "d") + kim(1, phutTo) + dau(1, "fill-duo"),
});

// ---- clock-minus ----
const DUR = 900, T = 325;
const D = dauTru(DUR, 18.3333, [[0, "L", 15, 21.6667], [165, "G", 18.9333, 22.4], [210, "L", 18.9333, 22.4], [T, "F", 13.7333, 22.4], [T + 105, "O", 11.8667, 22.6], [T + 145, "L", 11.8667, 22.6], [645, "G", 15.3333, 21.5333], [780, "G", 15, 21.6667]]);
const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), KIM = quay([[0, 0], [T, 0, em], [T + 205, -84, em], [T + 220, -84, em], [735, 9, muot], [860, 0, muot]]);
const YEN = "M21.6667 18.3333H15";
export default {
  y: "Dấu trừ co ngắn lùi ra rồi phóng dài thọc vào mặt đồng hồ, vỏ bị đẩy dạt sang trái, kim phút bị hất lùi ngược chiều gần một góc tư rồi bật về 12 giờ",
  spec: spec(DUR, {
    ...D.bp,
    vo: { o: "12 12", tx: `${T}L 0, ${T + 110}O -1.0667, ${T + 145}L -1.0667, 640G .2, 780G 0`, ty: `${T}L 0, ${T + 110}O .2667, ${T + 145}L .2667, 640G 0` },
    phut: khung(DUR, "12 12", "vo", (t) => ({ r: KIM(t) })),
    gio: { o: "12 12", up: "vo" },
  }, { tron: true }),
  ve: matDongHo({
    vien: "M21.3489 14.3333C21.5375 13.5831 21.6667 12.8089 21.6667 12C21.6667 6.6611 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6611 2.3333 12C2.3333 17.3389 6.6613 21.6667 12 21.6667C12.2495 21.6667 12.494 21.6481 12.7385 21.6296",
    nen: "M12 18.3333C12 16.6791 13.3457 15.3333 15 15.3333H21.3433C21.7263 14.2929 21.6667 13.1732 21.6667 12C21.6667 6.6611 17.3388 2.3333 12 2.3333C6.6612 2.3333 2.3333 6.6611 2.3333 12C2.3333 17.3389 6.6613 21.6667 12 21.6667C12.3976 21.6667 13.3172 21.9321 13.3172 20.8281C12.5233 20.2919 12 19.3631 12 18.3333Z",
    ho: netDen("yen", YEN, 6) + D.ho, hoNen: netDen("yen", YEN, 5.6) + D.ho,
  }, D.ve),
};
