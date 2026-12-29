import { spec, net, den } from "./_dung.mjs";
import { lacThan, bongBong } from "./message-check.mjs";
const CONG = "M13.75 11.25V16.25M16.25 13.75H11.25";
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống), nên bật mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
// Góc phải dưới của thân bị dấu gọt thành gai lúc dấu xoay quá: một miếng cắt (goc) nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng lắc quanh mũi đuôi như con lật đật rồi cả hai đứng yên",
  spec: spec(860, {
    cong: { o: "13.75 13.75", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 300S 1.14, 385G 1.08, 440G 1.08, 570G .97, 710G 1", ty: "140O .35, 170G .35, 290G .3, 390G -.4, 440G -.4, 570G .12, 710G 0" },
    goc: { o: "16.6 13", up: "than", ty: "200G 0, 340O -1.3, 440G -1.3, 600G 0" },
    than: lacThan(200),
  }, { tron: true }),
  ve: bongBong({
    khung: "M16.25 9.62671V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.29269 14.2158",
    nen: "M14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L9.02839 14.1084C9.00971 13.9917 9 13.872 9 13.75C9 12.5074 10.0074 11.5 11.25 11.5H11.5V11.25C11.5 11.0947 11.5157 10.943 11.5457 10.7966C11.7121 9.98355 12.317 9.33025 13.1024 9.09459C13.3075 9.03306 13.5249 9 13.75 9C13.9053 9 14.057 9.01574 14.2034 9.04571C14.8189 9.17167 15.3429 9.54895 15.6634 10.0656C15.7294 10.172 16.25 10.3469 16.25 9.53143V4.25C16.25 3.146 15.355 2.25 14.25 2.25Z",
    ho: ["than", "cong"].map((p) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${p === "than" ? 4.2 : 4.5}" stroke-linecap="round" d="${CONG}"/>`).join("") + den("goc", "M15.3 12H18V15H15.3Z"),
    phu: (c) => net("cong", CONG, c),
  }),
};
