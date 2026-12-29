import { spec, mang } from "./_dung.mjs";
import { batThan, bongBong } from "./chat-bubble-check.mjs";
const DOM = "M17.4873 12.5381L15.5928 11.9072L14.9615 10.0127C14.8594 9.707 14.5728 9.5 14.2501 9.5C13.9274 9.5 13.6407 9.707 13.5387 10.0127L12.9074 11.9072L11.0129 12.5381C10.7067 12.6406 10.5002 12.9268 10.5002 13.25C10.5002 13.5732 10.7067 13.8594 11.0129 13.9619L12.9074 14.5928L13.5387 16.4873C13.6408 16.793 13.9274 17 14.2501 17C14.5728 17 14.8595 16.793 14.9615 16.4873L15.5928 14.5928L17.4873 13.9619C17.7935 13.8594 18 13.5732 18 13.25C18 12.9268 17.7935 12.6406 17.4873 12.5381Z";
const XOAY = "160O -18, 190G -18, 390S 93, 440G 96, 590G 88, 720G 90", DX = "160O -.1, 190G -.1, 280G -.52, 340L -.52, 440G -.42, 590G -.15, 854L -.1, 859L 0", DY = "260G 0, 400O -.3, 440G -.3, 590G .05, 720G 0";
// Đốm to nhất lúc đang chéo góc (bốn cánh chỉ vào khoảng trống), nên bùng mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
export default {
  y: "Đốm sáng thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng, ánh loé hắt bong bóng bật ngửa quanh đỉnh đuôi, sáng dịu thì bong bóng rơi về",
  spec: spec(860, {
    dom: { o: "14.25 13.25", deu: 90, s: "160O .5, 190G .5, 310S 1.2, 390G 1.08, 440G 1.06, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    // Lỗ quanh đốm ở bản tô thu ít hơn đốm, để lúc đốm nhỏ khe vẫn đủ rộng.
    khe: { o: "14.25 13.25", deu: 90, s: "160O .72, 190G .72, 310S 1.2, 390G 1.08, 440G 1.06, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    than: batThan(225),
  }, { tron: true }),
  ve: bongBong({
    khung: "M15.75 7.6602V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H8.25",
    nen: "M13.75 2.75H4.25C3.145 2.75 2.25 3.645 2.25 4.75V16.25L6 13.25H9C9 13.2404 9.00012 13.2309 9.00036 13.2214C9.01241 12.2638 9.62916 11.4195 10.5367 11.1157L11.7215 10.7211L12.1156 9.53849C12.4216 8.62132 13.281 8 14.2501 8C14.585 8 14.9066 8.07411 15.1969 8.20892C15.258 8.2373 15.3178 8.26838 15.3761 8.30206C15.6511 8.46109 15.75 7.87477 15.75 7.72849V4.75C15.75 3.645 14.855 2.75 13.75 2.75Z",
    ho: ["than", "khe"].map((p) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${p === "than" ? 2.7 : 3}" stroke-linejoin="round" d="${DOM}"/>`).join(""),
    phu: (c) => mang("dom", DOM, c),
  }),
};
