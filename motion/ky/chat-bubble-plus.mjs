import { spec, net } from "./_dung.mjs";
import { batThan, bongBong } from "./chat-bubble-check.mjs";
const CONG = "M14.75 10.75V15.75M17.25 13.25H12.25";
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống), nên bật mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
// Mép phải dấu chạm 18: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng bật ngửa quanh đỉnh đuôi rồi cả hai rơi về",
  spec: spec(860, {
    cong: { o: "14.75 13.25", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 300S 1.2, 385G 1.08, 440G 1.08, 570G .97, 710G 1", tx: "140O -.1, 170G -.1, 270G -.45, 385G -.48, 440G -.48, 570G -.2, 710G -.1, 854L -.1, 859L 0", ty: "140O .35, 170G .35, 390G -.9, 430G -.9, 570G .15, 710G 0" },
    than: batThan(220),
  }, { tron: true }),
  ve: bongBong({
    khung: "M15.75 7.9272V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H9.25",
    nen: "M13.75 2.75H4.25C3.145 2.75 2.25 3.645 2.25 4.75V16.25L6 13.25H10C10 12.0074 11.0074 11 12.25 11H12.5V10.75C12.5 9.50736 13.5074 8.5 14.75 8.5C15.0166 8.5 15.2724 8.54637 15.5097 8.63148C15.642 8.67892 15.75 8.52962 15.75 8.38907V4.75C15.75 3.645 14.855 2.75 13.75 2.75Z",
    ho: ["than", "cong"].map((p) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${p === "than" ? 4.2 : 4.5}" stroke-linecap="round" d="${CONG}"/>`).join(""),
    phu: (c) => net("cong", CONG, c),
  }),
};
