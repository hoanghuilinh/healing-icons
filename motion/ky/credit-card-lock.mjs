import { spec, net, mang, den } from "./_dung.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const KHOA = "M21.6667 17H16.3333C15.5973 17 15 17.5973 15 18.3333V20.3333C15 21.0693 15.5973 21.6667 16.3333 21.6667H21.6667C22.4027 21.6667 23 21.0693 23 20.3333V18.3333C23 17.5973 22.4027 17 21.6667 17Z", CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17";
const KHOAD = "M16.3333 16h5.3333A2.3333 2.3333 0 0 1 24 18.3333v2A2.3333 2.3333 0 0 1 21.6667 22.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 16";
// Bản Fill gốc vẽ ổ khoá lệch trái đúng 1 đơn vị: bộ phận riêng (khoat, cangt), cùng số, gốc xoay lệch theo.
const KHOAT = "M15 16h5.3333A2.3333 2.3333 0 0 1 22.6667 18.3333v2A2.3333 2.3333 0 0 1 20.3333 22.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 15 16", CANGT = "M15.6667 17V15a2 2 0 0 1 4 0V17";
const lo = (a, da, b, db) => [[a, da, 5.8667], [b, db, 3.8667]].map(([p, d, w]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
// Fill: lỗ quanh khoá để lại một gai nhọn ở cạnh phải thẻ khi thẻ nghiêng; miếng cắt goc nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
const LUI = "2L -.1333, 60G -.3333, 440L -.3333, 520O -.5333, 570L -.5333, 700G -.3333, 800G -.1733, 878L -.1733, 879L 0";
// Khoá hạ xuống nửa đơn vị trong lúc càng mở: chừa khe cho càng với dải từ ngay trên đầu.
const khoa = { ty: "120G .5333, 290O 1, 370L 1, 455F .6667, 530O .6667, 700G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" }, cang = { r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 200G -.1333, 290O -.4667, 370L -.4667, 455F 0" };
export default {
  y: "Càng khoá bật mở hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi càng sập xuống khoá lại cùng lúc thẻ đập xuống nằm yên",
  spec: spec(880, {
    khoa: { o: "19 22.6667", tx: LUI, ...khoa }, cang: { o: "21 17", up: "khoa", ...cang },
    khoat: { o: "17.6667 22.6667", ...khoa }, cangt: { o: "19.6667 17", up: "khoat", ...cang },
    goc: { o: "22.4 17.3333", up: "than", ty: "170L 0, 300S -4.8, 460L -4.8, 540F 0" },
    ...batThe(170, { dai: 140, giu: 70, sot: 0.9333 }),
  }, HO_TRON),
  ve: the({
    khung: "M21.6667 9.6667V7.6667C21.6667 6.1947 20.4733 5 19 5H5C3.5267 5 2.3333 6.1947 2.3333 7.6667V16.3333C2.3333 17.8053 3.5267 19 5 19H11",
    nen: "M18.6667 9.6667H2.3333V16.3333C2.3333 17.8067 3.5272 19 5 19H12V18.3333C12 16.7945 12.8019 15.444 14.0104 14.6745C14.1709 12.1777 16.1715 10.1999 18.6667 10.0323V9.6667Z",
    mat: "M10.6667 18.3333c0-1.5053.796-2.8653 2.0093-3.6427.1067-1.7307 1.1067-3.2107 2.5347-4.024H1.3333v5.6667c0 2.0227 1.644 3.6667 3.6667 3.6667h5.6667zM22.6573 14.6907s.0053.0053.0093.008v-4.0307h-2.544c1.428.812 2.428 2.292 2.5347 4.024Z",
    matd: "M1.3333 7.6667C1.3333 5.6411 2.9744 4 5 4H19C21.0256 4 22.6667 5.6411 22.6667 7.6667V11.6011C21.7535 10.6164 20.4485 10 19 10C16.3483 10 14.1777 12.0657 14.0104 14.6752C12.8018 15.444 12 16.7943 12 18.3333V20H5C2.9744 20 1.3333 18.3589 1.3333 16.3333V7.6667Z",
    daid: "M1.3333 8.6667H22.6667V10.6667H21.4956C20.7612 10.2426 19.9088 10 19 10C18.0912 10 17.2388 10.2426 16.5044 10.6667H1.3333V8.6667Z",
    ho: lo("cangt", CANGT, "khoat", KHOAT) + den("goc", "M19.4667 15.2H24.6667V20.5333H19.4667Z"), hoD: lo("cang", CANG, "khoa", KHOAD),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cangt", CANGT, c) + mang("khoat", KHOAT, c),
    phutD: (c) => net("cang", CANG, c) + mang("khoa", KHOAD, c),
  }),
};
