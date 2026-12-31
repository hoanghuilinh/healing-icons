import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thuMuc, hich } from "./folder-bookmark.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M18 19.6667H23", RANG = "M21 19.6667V21.6667";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const DAU = {
  // Đầu nét đáy thư mục nằm ngang vòng chìa (ở file-key thì thấp hơn), nên chỉ lùi 1 thay vì 1,4 để chừa khe trên 0,6. Đầu chìa chạm 24: lúc động giữ lùi vào 0,1.
  chia: { o: "15 19.6667", tx: "2L -.1333, 165O -1.3333, 200L -1.3333, 300F -.1333, 455L -.1333, 600G -.1333, 897L -.1333, 899L 0", ty: "165O -.6667, 200L -.6667, 300F -.6667, 455L -.6667, 600G 0", r: "165O 5.5, 455L 5.5, 600G -2.5, 750G 0" },
  vong: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
  ruot: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
  rang: { o: "21 19.6667", up: "chia", d: van((c) => (1 - c) * 1.5) },
};
const VAI = "M21 15.6667V11.6667C21 10.1947 19.8067 9 18.3333 9";
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, cú vặn giật thư mục nảy góc, nắp bật hé ra rồi khép lại",
  spec: spec(DUR, { ...hich(345, { dai: 115, ve: 200, ngang: .3333 }), ...DAU }, { tron: true }),
  ve: thuMuc({
    lung: 12.1253, vai: VAI, day: 8.3333, ho: den("chia", tron(5.4667)) + netDen("chia", THAN, 5.6),
    nen: "M18.3333 9C19.8067 9 21 10.1933 21 11.6667V15.7257C21 16.1596 20.4433 16.5483 20.1869 16.1983C19.1632 14.8016 17.5192 14 15 14C11.8703 14 9.3333 16.5371 9.3333 19.6667C9.3333 19.8923 9.3077 20.1147 9.3333 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9H18.3333Z",
    khuyet: "M9.5827 21.3333a5.6667 5.6667 0 0 1 10.2253-4.6667H26.6667V26.6667H9.5827z",
  }, chia),
};
