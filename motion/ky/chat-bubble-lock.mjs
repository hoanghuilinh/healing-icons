import { spec, net, mang } from "./_dung.mjs";
import { bongBong } from "./chat-bubble-check.mjs";
const KHOA = "M16.25 12.75H12.25C11.6977 12.75 11.25 13.1977 11.25 13.75V15.25C11.25 15.8023 11.6977 16.25 12.25 16.25H16.25C16.8023 16.25 17.25 15.8023 17.25 15.25V13.75C17.25 13.1977 16.8023 12.75 16.25 12.75Z", CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75";
const KHOAT = "M12.25 12h4A1.75 1.75 0 0 1 18 13.75v1.5A1.75 1.75 0 0 1 16.25 17h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 12";
const LUI = "2L -.13, 60G -.25, 440L -.25, 520O -.4, 570L -.4, 700G -.25, 800G -.13, 878L -.13, 879L 0";
export default {
  y: "Càng khoá bật mở hích bong bóng bật ngửa quanh đỉnh đuôi, rồi càng sập xuống khoá lại, giật bong bóng về và cả hai lún một nhịp",
  spec: spec(880, {
    // Khoá sát mép 18: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
    khoa: { o: "14.25 17", tx: LUI, ty: "120O 0, 290O -.1, 370L -.1, 455F .35, 530O .35, 680G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "15.75 12.75", up: "khoa", r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 290O -.45, 370L -.45, 455F 0" },
    than: { o: "2.25 16.25", r: "130G 0, 285O -6, 375G -5.8, 465F 0, 540O 1.4, 700G -.3, 800G 0" },
  }, { tron: true }),
  ve: bongBong({
    khung: "M15.75 7.0176V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H8.2831",
    nen: "M13.75 2.75H4.25C3.145 2.75 2.25 3.645 2.25 4.75V16.25L6 13.25H9.02734C9.17297 12.3069 9.73495 11.4976 10.5078 11.0059C10.6336 9.04898 12.2614 7.5 14.25 7.5C14.6935 7.5 15.1191 7.57704 15.514 7.71848C15.6438 7.76496 15.75 7.61837 15.75 7.4805V4.75C15.75 3.645 14.855 2.75 13.75 2.75Z",
    ho: [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join(""),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
