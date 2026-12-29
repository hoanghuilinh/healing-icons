import { spec, net, den } from "./_dung.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const CONG = "M13.75 11.75V16.75M16.25 14.25H11.25";
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống), nên bật mạnh mà không chạm hai đầu nét của thẻ.
// Bản tô: góc phải dưới của thẻ bị lỗ gọt thành gai khi thẻ nghiêng; miếng cắt goc nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi thẻ đập xuống nằm yên",
  spec: spec(860, {
    cong: { o: "13.75 14.25", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 335S 1.11, 395G 1.08, 440G 1.08, 570G .97, 710G 1", ty: "140O .2, 170G .2, 290G .15, 390G -.4, 440G -.4, 570G .12, 710G 0" },
    goc: { o: "16.6 13", up: "than", ty: "230L 0, 370S -1.2, 450G -1.2, 595F 0" },
    ...batThe(230, { dai: 165 }),
  }, HO_TRON),
  ve: the({
    khung: "M16.25 10.1091V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H8.25",
    nen: "M15.649 10.553H16.25V7.25H1.75V12.25C1.75 13.355 2.645 14.25 3.75 14.25H9C9 13.0071 10.007 12 11.25 12H11.5V11.75C11.5 10.5071 12.507 9.5 13.75 9.5C14.5517 9.5 15.2505 9.92189 15.649 10.553Z",
    mat: "M9 14.25C9 13.009 10.009 12 11.25 12H11.5V11.75C11.5 10.509 12.509 9.5 13.75 9.5S16 10.509 16 11.75V12H16.25C16.514 12 16.764 12.054 17 12.138V8H1V12.25C1 13.767 2.233 15 3.75 15H9.138C9.054 14.764 9 14.514 9 14.25Z",
    matd: "M1 5.75C1 4.23079 2.23079 3 3.75 3H14.25C15.7692 3 17 4.23079 17 5.75V12.128C16.7654 12.0451 16.513 12 16.25 12H16V11.75C16 10.5074 14.9926 9.5 13.75 9.5C12.5074 9.5 11.5 10.5074 11.5 11.75V12H11.25C10.0074 12 9 13.0074 9 14.25C9 14.513 9.04512 14.7654 9.12803 15H3.75C2.23079 15 1 13.7692 1 12.25V5.75Z",
    ho: `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.4" stroke-linecap="round" d="${CONG}"/>` + den("goc", "M15.4 12.4H18.5V15.4H15.4Z"),
    phu: (c) => net("cong", CONG, c),
  }),
};
