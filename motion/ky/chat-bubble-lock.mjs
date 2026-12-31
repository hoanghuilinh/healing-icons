import { spec, net, mang } from "./_dung.mjs";
import { bongBong } from "./chat-bubble-check.mjs";
const KHOA = "M21.6667 17H16.3333C15.5969 17 15 17.5969 15 18.3333V20.3333C15 21.0697 15.5969 21.6667 16.3333 21.6667H21.6667C22.4031 21.6667 23 21.0697 23 20.3333V18.3333C23 17.5969 22.4031 17 21.6667 17Z", CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17";
const KHOAT = "M16.3333 16h5.3333A2.3333 2.3333 0 0 1 24 18.3333v2A2.3333 2.3333 0 0 1 21.6667 22.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 16";
const LUI = "2L -.1733, 60G -.3333, 440L -.3333, 520O -.5333, 570L -.5333, 700G -.3333, 800G -.1733, 878L -.1733, 879L 0";
export default {
  y: "Càng khoá bật mở hích bong bóng bật ngửa quanh đỉnh đuôi, rồi càng sập xuống khoá lại, giật bong bóng về và cả hai lún một nhịp",
  spec: spec(880, {
    // Khoá sát mép 24: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
    khoa: { o: "19 22.6667", tx: LUI, ty: "120O 0, 290O -.1333, 370L -.1333, 455F .4667, 530O .4667, 680G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "21 17", up: "khoa", r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 290O -.6, 370L -.6, 455F 0" },
    than: { o: "3 21.6667", r: "130G 0, 285O -6, 375G -5.8, 465F 0, 540O 1.4, 700G -.3, 800G 0" },
  }, { tron: true }),
  ve: bongBong({
    khung: "M21 9.3568V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H11.0441",
    nen: "M18.3333 3.6667H5.6667C4.1933 3.6667 3 4.86 3 6.3333V21.6667L8 17.6667H12.0365C12.2306 16.4092 12.9799 15.3301 14.0104 14.6745C14.1781 12.0653 16.3485 10 19 10C19.5913 10 20.1588 10.1027 20.6853 10.2913C20.8584 10.3533 21 10.1578 21 9.974V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z",
    ho: [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join(""),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
