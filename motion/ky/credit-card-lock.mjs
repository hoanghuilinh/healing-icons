import { spec, net, mang, den } from "./_dung.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const KHOA = "M16.25 12.75H12.25C11.698 12.75 11.25 13.198 11.25 13.75V15.25C11.25 15.802 11.698 16.25 12.25 16.25H16.25C16.802 16.25 17.25 15.802 17.25 15.25V13.75C17.25 13.198 16.802 12.75 16.25 12.75Z", CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75";
const KHOAD = "M12.25 12h4A1.75 1.75 0 0 1 18 13.75v1.5A1.75 1.75 0 0 1 16.25 17h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 12";
// Bản Fill gốc vẽ ổ khoá lệch trái đúng 1 đơn vị: bộ phận riêng (khoat, cangt), cùng số, gốc xoay lệch theo.
const KHOAT = "M11.25 12h4A1.75 1.75 0 0 1 17 13.75v1.5A1.75 1.75 0 0 1 15.25 17h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 11.25 12", CANGT = "M11.75 12.75V11.25a1.5 1.5 0 0 1 3 0V12.75";
const lo = (a, da, b, db) => [[a, da, 4.4], [b, db, 2.9]].map(([p, d, w]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
// Fill: lỗ quanh khoá để lại một gai nhọn ở cạnh phải thẻ khi thẻ nghiêng; miếng cắt goc nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
const LUI = "2L -.1, 60G -.25, 440L -.25, 520O -.4, 570L -.4, 700G -.25, 800G -.13, 878L -.13, 879L 0";
// Khoá hạ xuống nửa đơn vị trong lúc càng mở: chừa khe cho càng với dải từ ngay trên đầu.
const khoa = { ty: "120G .4, 290O .75, 370L .75, 455F .5, 530O .5, 700G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" }, cang = { r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 200G -.1, 290O -.35, 370L -.35, 455F 0" };
export default {
  y: "Càng khoá bật mở hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi càng sập xuống khoá lại cùng lúc thẻ đập xuống nằm yên",
  spec: spec(880, {
    khoa: { o: "14.25 17", tx: LUI, ...khoa }, cang: { o: "15.75 12.75", up: "khoa", ...cang },
    khoat: { o: "13.25 17", ...khoa }, cangt: { o: "14.75 12.75", up: "khoat", ...cang },
    goc: { o: "16.8 13", up: "than", ty: "170L 0, 300S -3.6, 460L -3.6, 540F 0" },
    ...batThe(170, { dai: 140, giu: 70, sot: 0.7 }),
  }, HO_TRON),
  ve: the({
    khung: "M16.25 7.25V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H8.25",
    nen: "M14 7.25H1.75V12.25C1.75 13.355 2.6454 14.25 3.75 14.25H9V13.75C9 12.5959 9.6014 11.583 10.5078 11.0059C10.6282 9.13331 12.1286 7.6499 14 7.5242V7.25Z",
    mat: "M8 13.75c0-1.129.597-2.149 1.507-2.732.08-1.298.83-2.408 1.901-3.018H1v4.25c0 1.517 1.233 2.75 2.75 2.75h4.25zM16.993 11.018s.004.004.007.006v-3.023h-1.908c1.071.609 1.821 1.719 1.901 3.018Z",
    matd: "M1 5.75C1 4.23079 2.23079 3 3.75 3H14.25C15.7692 3 17 4.23079 17 5.75V8.7008C16.3151 7.96227 15.3364 7.5 14.25 7.5C12.2612 7.5 10.6333 9.04926 10.5078 11.0064C9.60133 11.583 9 12.5957 9 13.75V15H3.75C2.23079 15 1 13.7692 1 12.25V5.75Z",
    daid: "M1 6.5H17V8H16.1217C15.5709 7.68198 14.9316 7.5 14.25 7.5C13.5684 7.5 12.9291 7.68198 12.3783 8H1V6.5Z",
    ho: lo("cangt", CANGT, "khoat", KHOAT) + den("goc", "M14.6 11.4H18.5V15.4H14.6Z"), hoD: lo("cang", CANG, "khoa", KHOAD),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cangt", CANGT, c) + mang("khoat", KHOAT, c),
    phutD: (c) => net("cang", CANG, c) + mang("khoa", KHOAD, c),
  }),
};
