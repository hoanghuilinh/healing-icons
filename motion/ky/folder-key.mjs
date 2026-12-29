import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thuMuc, hich } from "./folder-bookmark.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.5 14.75H17.25", RANG = "M15.75 14.75V16.25";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const DAU = {
  // Đầu nét đáy thư mục nằm ngang vòng chìa (ở file-key thì thấp hơn), nên chỉ lùi 1 thay vì 1,4 để chừa khe trên 0,6. Đầu chìa chạm 18: lúc động giữ lùi vào 0,1.
  chia: { o: "11.25 14.75", tx: "2L -.1, 165O -1, 200L -1, 300F -.1, 455L -.1, 600G -.1, 897L -.1, 899L 0", ty: "165O -.5, 200L -.5, 300F -.5, 455L -.5, 600G 0", r: "165O 5.5, 455L 5.5, 600G -2.5, 750G 0" },
  vong: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
  ruot: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
  rang: { o: "15.75 14.75", up: "chia", d: van((c) => (1 - c) * 1.5) },
};
const VAI = "M15.75 11.75V8.75C15.75 7.646 14.855 6.75 13.75 6.75";
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, cú vặn giật thư mục nảy góc, nắp bật hé ra rồi khép lại",
  spec: spec(DUR, { ...hich(345, { dai: 115, ve: 200, ngang: .25 }), ...DAU }, { tron: true }),
  ve: thuMuc({
    lung: 9.094, vai: VAI, day: 6.25, ho: den("chia", tron(4.1)) + netDen("chia", THAN, 4.2),
    nen: "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V11.7943C15.75 12.1197 15.3325 12.4112 15.1402 12.1487C14.3724 11.1012 13.1394 10.5 11.25 10.5C8.90276 10.5 7 12.4028 7 14.75C7 14.9192 6.98077 15.086 7 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M7.187 16a4.25 4.25 0 0 1 7.669-3.5H20V20H7.187z",
  }, chia),
};
