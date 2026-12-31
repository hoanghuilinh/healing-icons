import { spec, net, den } from "./_dung.mjs";
import { lacThan, bongBong } from "./message-check.mjs";
const CONG = "M18.3333 15V21.6667M21.6667 18.3333H15";
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống), nên bật mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
// Góc phải dưới của thân bị dấu gọt thành gai lúc dấu xoay quá: một miếng cắt (goc) nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng lắc quanh mũi đuôi như con lật đật rồi cả hai đứng yên",
  spec: spec(860, {
    cong: { o: "18.3333 18.3333", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 300S 1.14, 385G 1.08, 440G 1.08, 570G .97, 710G 1", ty: "140O .4667, 170G .4667, 290G .4, 390G -.5333, 440G -.5333, 570G .16, 710G 0" },
    goc: { o: "22.1333 17.3333", up: "than", ty: "230G 0, 370O -1.7333, 470G -1.7333, 630G 0" },
    than: lacThan(230),
  }, { tron: true }),
  ve: bongBong({
    khung: "M21.6667 12.8356V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.0569 18.9544",
    nen: "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.0379 18.8112C12.0129 18.6556 12 18.496 12 18.3333C12 16.6765 13.3432 15.3333 15 15.3333H15.3333V15C15.3333 14.7929 15.3543 14.5907 15.3943 14.3955C15.6161 13.3114 16.4227 12.4403 17.4699 12.1261C17.7433 12.0441 18.0332 12 18.3333 12C18.5404 12 18.7427 12.021 18.9379 12.0609C19.7585 12.2289 20.4572 12.7319 20.8845 13.4208C20.9725 13.5627 21.6667 13.7959 21.6667 12.7086V5.6667C21.6667 4.1947 20.4733 3 19 3Z",
    ho: ["than", "cong"].map((p) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${p === "than" ? 5.6 : 6}" stroke-linecap="round" d="${CONG}"/>`).join("") + den("goc", "M20.4 16H24V20H20.4Z"),
    phu: (c) => net("cong", CONG, c),
  }),
};
