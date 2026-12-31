import { spec, net } from "./_dung.mjs";
import { batThan, bongBong } from "./chat-bubble-check.mjs";
const CONG = "M19.6667 14.3333V21M23 17.6667H16.3333";
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống), nên bật mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
// Mép phải dấu chạm 24: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng bật ngửa quanh đỉnh đuôi rồi cả hai rơi về",
  spec: spec(860, {
    cong: { o: "19.6667 17.6667", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 300S 1.2, 385G 1.08, 440G 1.08, 570G .97, 710G 1", tx: "140O -.1333, 170G -.1333, 270G -.6, 385G -.64, 440G -.64, 570G -.2667, 710G -.1333, 854L -.1333, 859L 0", ty: "140O .4667, 170G .4667, 390G -1.2, 430G -1.2, 570G .2, 710G 0" },
    than: batThan(220),
  }, { tron: true }),
  ve: bongBong({
    khung: "M21 10.5696V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H12.3333",
    nen: "M18.3333 3.6667H5.6667C4.1933 3.6667 3 4.86 3 6.3333V21.6667L8 17.6667H13.3333C13.3333 16.0099 14.6765 14.6667 16.3333 14.6667H16.6667V14.3333C16.6667 12.6765 18.0099 11.3333 19.6667 11.3333C20.0221 11.3333 20.3632 11.3952 20.6796 11.5086C20.856 11.5719 21 11.3728 21 11.1854V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z",
    ho: ["than", "cong"].map((p) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${p === "than" ? 5.6 : 6}" stroke-linecap="round" d="${CONG}"/>`).join(""),
    phu: (c) => net("cong", CONG, c),
  }),
};
