import { spec, mang, den } from "./_dung.mjs";
import { lacThan, bongBong } from "./message-check.mjs";
const DOM = "M16.9873 12.5381L15.0928 11.9072L14.4615 10.0127C14.3594 9.707 14.0728 9.5 13.7501 9.5C13.4274 9.5 13.1407 9.707 13.0387 10.0127L12.4074 11.9072L10.5129 12.5381C10.2067 12.6406 10.0002 12.9268 10.0002 13.25C10.0002 13.5732 10.2067 13.8594 10.5129 13.9619L12.4074 14.5928L13.0387 16.4873C13.1408 16.793 13.4274 17 13.7501 17C14.0728 17 14.3595 16.793 14.4615 16.4873L15.0928 14.5928L16.9873 13.9619C17.2935 13.8594 17.5 13.5732 17.5 13.25C17.5 12.9268 17.2935 12.6406 16.9873 12.5381Z";
const DX = "190G 0, 300G .15, 440G .15, 590G 0", XOAY = "160O -18, 190G -18, 390S 93, 440G 96, 590G 88, 720G 90", DY = "160O .35, 190G .35, 280G .3, 400G -.4, 440G -.4, 590G .05, 720G 0";
// Đốm to nhất lúc đang chéo góc (bốn cánh chỉ vào khoảng trống), nên bùng mạnh mà không chạm hai đầu nét.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép phải của thân không lòi mũi nhọn lúc dấu nhỏ hay nhảy.
// Góc phải dưới của thân bị dấu gọt thành gai lúc dấu xoay quá: một miếng cắt (goc) nằm sẵn trong lỗ, trượt lên gọt phẳng gai rồi hạ về.
export default {
  y: "Đốm sáng thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng, ánh loé hắt bong bóng lắc quanh mũi đuôi như con lật đật, sáng dịu thì đứng yên",
  spec: spec(860, {
    dom: { o: "13.75 13.25", deu: 90, s: "160O .5, 190G .5, 305S 1.14, 390G 1.05, 440G 1.04, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    // Lỗ quanh đốm ở bản tô thu ít hơn đốm, để lúc đốm nhỏ khe vẫn đủ rộng.
    khe: { o: "13.75 13.25", deu: 90, s: "160O .72, 190G .72, 305S 1.14, 390G 1.05, 440G 1.04, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    goc: { o: "16.6 13", up: "than", ty: "205G 0, 340O -1.7, 440G -1.7, 600G 0" },
    than: lacThan(205),
  }, { tron: true }),
  ve: bongBong({
    khung: "M16.25 8.5928V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.00031 14.4501",
    nen: "M3.75 2.25H14.25C15.355 2.25 16.25 3.146 16.25 4.25V8.81759C16.136 8.94137 15.8041 9.27721 15.6275 9.00998C15.2185 8.39084 14.5191 8 13.7501 8C12.781 8 11.9216 8.62132 11.6156 9.53849L11.2215 10.7211L10.0367 11.1157C9.12014 11.4225 8.50018 12.2806 8.50018 13.25C8.50018 13.5682 8.56698 13.8744 8.68914 14.1531L5.75 16.25V13.25H3.75C2.645 13.25 1.75 12.354 1.75 11.25V4.25C1.75 3.146 2.645 2.25 3.75 2.25Z",
    ho: ["than", "khe"].map((p) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${p === "than" ? 2.7 : 3}" stroke-linejoin="round" d="${DOM}"/>`).join("") + den("goc", "M15.2 11.2H18V15H15.2Z"),
    phu: (c) => mang("dom", DOM, c),
  }),
};
