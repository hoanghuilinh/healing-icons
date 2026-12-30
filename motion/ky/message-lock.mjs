import { spec, net, mang } from "./_dung.mjs";
import { lacThan, bongBong } from "./message-check.mjs";
const KHOA = "M16.25 12.75H12.25C11.6977 12.75 11.25 13.1977 11.25 13.75V15.25C11.25 15.8023 11.6977 16.25 12.25 16.25H16.25C16.8023 16.25 17.25 15.8023 17.25 15.25V13.75C17.25 13.1977 16.8023 12.75 16.25 12.75Z", CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75";
const KHOAT = "M12.25 12h4A1.75 1.75 0 0 1 18 13.75v1.5A1.75 1.75 0 0 1 16.25 17h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 12";
const LUI = "2L -.13, 60G -.25, 440L -.25, 520O -.4, 570L -.4, 700G -.25, 800G -.13, 878L -.13, 879L 0";
export default {
  y: "Càng khoá bật mở hích bong bóng nghiêng quanh mũi đuôi, rồi càng sập xuống khoá lại, bong bóng lắc trả qua bên kia và khoá lún một nhịp",
  spec: spec(880, {
    // Khoá sát mép 18: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
    khoa: { o: "14.25 17", tx: LUI, ty: "120O 0, 290O .35, 370L .35, 455F .35, 530O .35, 680G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "15.75 12.75", up: "khoa", r: "120G 0, 300P 38, 370L 38, 440F 0", ty: "120G 0, 290O -.3, 370L -.3, 440F 0" },
    than: lacThan(155),
  }, { tron: true }),
  ve: bongBong({
    khung: "M16.25 7.24219V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.25 14.25",
    nen: "M14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L9 14.259V13.75C9 12.6039 9.59356 11.5958 10.4904 11.0171L10.5078 11.0059C10.5628 10.1497 10.9054 9.37168 11.4398 8.76724C12.127 7.99011 13.1314 7.5 14.25 7.5C14.8666 7.5 15.4485 7.64891 15.9616 7.91271C16.1423 8.00558 16.25 7.6885 16.25 7.48535V4.25C16.25 3.146 15.355 2.25 14.25 2.25Z",
    ho: [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join(""),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
