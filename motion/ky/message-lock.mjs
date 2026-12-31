import { spec, net, mang } from "./_dung.mjs";
import { lacThan, bongBong } from "./message-check.mjs";
const KHOA = "M21.6667 17H16.3333C15.5969 17 15 17.5969 15 18.3333V20.3333C15 21.0697 15.5969 21.6667 16.3333 21.6667H21.6667C22.4031 21.6667 23 21.0697 23 20.3333V18.3333C23 17.5969 22.4031 17 21.6667 17Z", CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17";
const KHOAT = "M16.3333 16h5.3333A2.3333 2.3333 0 0 1 24 18.3333v2A2.3333 2.3333 0 0 1 21.6667 22.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 16";
const LUI = "2L -.1733, 60G -.3333, 440L -.3333, 520O -.5333, 570L -.5333, 700G -.3333, 800G -.1733, 878L -.1733, 879L 0";
export default {
  y: "Càng khoá bật mở hích bong bóng nghiêng quanh mũi đuôi, rồi càng sập xuống khoá lại, bong bóng lắc trả qua bên kia và khoá lún một nhịp",
  spec: spec(880, {
    // Khoá sát mép 24: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
    khoa: { o: "19 22.6667", tx: LUI, ty: "120O 0, 290O .4667, 370L .4667, 455F .4667, 530O .4667, 680G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "21 17", up: "khoa", r: "120G 0, 300P 38, 370L 38, 440F 0", ty: "120G 0, 290O -.4, 370L -.4, 440F 0" },
    than: lacThan(155),
  }, { tron: true }),
  ve: bongBong({
    khung: "M21.6667 9.6563V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11 19",
    nen: "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12 19.012V18.3333C12 16.8052 12.7914 15.4611 13.9872 14.6895L14.0104 14.6745C14.0837 13.5329 14.5405 12.4956 15.2531 11.6897C16.1693 10.6535 17.5085 10 19 10C19.8221 10 20.598 10.1985 21.2821 10.5503C21.5231 10.6741 21.6667 10.2513 21.6667 9.9805V5.6667C21.6667 4.1947 20.4733 3 19 3Z",
    ho: [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join(""),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
