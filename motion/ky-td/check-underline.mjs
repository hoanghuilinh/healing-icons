import goc, { ky } from "../ky/check-underline.mjs";
export default {
  y: "Ký tên phóng tay: dấu tích nhấc bổng ra sau lấy đà, khuỷu cắm xuống làm mẩu gạch bập bênh, rồi lao sang phải, nét ký bắn rời khỏi chỗ vọt ra ngoài mép phải, dấu tích ngả rạp đuổi theo, cuối cùng nét ký duỗi ngược về đầu trái",
  spec: ky(950, {
    tich: {
      tx: "10S -3.6, 13L -3.6, 18F -3.2, 20L -3.2, 31O 4, 34L 4, 46S -.5, 55S 0",
      ty: "10S -2.6, 13L -2.6, 18F 2.3, 20L 2.3, 26S -.2, 31S -.6, 34L -.6, 42S .2, 50S 0",
      r: "10S -16, 13L -16, 18F 3, 20L 3, 31O 17, 34L 17, 46S -5, 55S 0",
    },
    gach: {
      d: "1L 0, 12S .71, 19L .71, 25S .32, 31O .28, 34L .28, 46S 0",
      tx: "20L 0, 31O 10.4, 34L 10.4, 46S -.7, 55S 0",
      ty: "10S -1.4, 13L -1.4, 18F .6, 20O 1, 21L 1, 28S 0", r: "17L 0, 19O -9, 21L -9, 28S 0",
    },
  }),
  ve: goc.ve,
};
