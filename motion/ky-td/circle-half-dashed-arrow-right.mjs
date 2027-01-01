import goc, { nhaChot } from "../ky/circle-half-dashed-arrow-right.mjs";
export default {
  y: "Như lên dây cót ba nấc: nét đứt nhảy ngược từng nấc quanh vòng, mỗi lần khựng lệch hẳn chỗ cũ, kéo mũi tên lùi một khấc, rồi chốt bật, nét đứt chạy ù xuôi về, tên phóng vọt hất nửa vòng liền văng rời ra ngoài bên phải, rồi cả hai trôi về khép vòng",
  spec: nhaChot(1120, {
    quay: "105S -25, 120L -25, 225S -68, 240L -68, 345S -112, 365L -112, 615S 5, 840S -1, 980G 0",
    ten: {
      mui: "105S -1.1, 120L -1.1, 225S -2.2, 240L -2.2, 345S -3.4, 375L -3.4, 590S 4.9, 615L 4.9, 900S -.4, 1040G 0",
      duoi: "105S -.9, 120L -.9, 225S -1.7, 240L -1.7, 345S -2.5, 375L -2.5, 585S 4.2, 610L 4.2, 900S -.4, 1040G 0",
      xoe: "105S 0, 240L 0, 345S 5, 375L 5, 590S -7, 615L 4, 900S 0, 1040G 0",
    },
    cung: "480L 0, 610S 3.9, 645L 3.9, 900S -.3, 1040G 0", theo: [535, 590],
  }),
  ve: goc.ve,
};
