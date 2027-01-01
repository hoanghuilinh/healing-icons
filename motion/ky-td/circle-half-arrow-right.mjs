import goc, { bat } from "../ky/circle-half-arrow-right.mjs";
export default {
  y: "Như bắt cú ném mạnh: găng chồm tới xoè rộng, mũi tên lùi lấy đà rồi lao thẳng vào lòng, găng bị hất văng ra sau, chao nghiêng mà các ngón vẫn khép chặt giữ tên, rồi trôi về và mở ra",
  spec: bat(1160, {
    ten: {
      mui: "220S -4.2, 230L -4.2, 415F -.8, 630O 5.1, 700L 5.1, 940S -.35, 1100G 0",
      duoi: "220S -3.1, 230L -3.1, 415F -.5, 630O 6.6, 700L 5.8, 940S -.35, 1100G 0",
      xoe: "220S -6, 230L -6, 415F -6, 630O 2, 700L 0, 940S 0, 1100G 0",
    },
    gang: {
      dat: "220S -2.9, 415L -2.9, 630O 3.6, 700L 3.6, 940S -.3, 1100G 0",
      cup: "220S -16, 410L -16, 640S 24.5, 710L 24.5, 950S -5, 1100G 0",
      xoay: "415L 0, 575S 6, 740S -4, 910S 0",
      nen: { ngang: "410L 0, 620S -.18, 700L -.19, 950S 0" },
    },
  }),
  ve: goc.ve,
};
