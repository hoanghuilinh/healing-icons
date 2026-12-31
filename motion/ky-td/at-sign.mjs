import goc, { quangDuoi } from "../ky/at-sign.mjs";
export default {
  y: "Đuôi vòng cuộn ngược sát chữ a, cả chữ nghiêng sâu bị nén lại, rồi bung nảy khỏi chỗ quăng đuôi chạy vút một vòng thật rộng ôm quanh mình, lắc trả rồi yên",
  spec: quangDuoi({
    rut: "40L 0, 250S .58, 290L .58, 590S 0", rutMoc: "40L 0, 250S .7, 290L .7, 590S 0",
    ca: { r: "250S 32, 290L 32, 590S -22, 760G 6, 900G 0", s: "250S .92, 290L .92, 540S 1.18, 600L 1.17, 770G .96, 900G 1", ty: "250S 1.6, 290L 1.6, 520S -2.5, 600L -2.4, 770G .4, 900G 0" },
    a: { sx: "250S .87, 290L .87, 470O 1.08, 600L 1.07, 760G .95, 880G 1", sy: "250S .92, 290L .92, 470O 1.1, 600L 1.08, 760G .97, 880G 1" },
  }),
  ve: goc.ve,
};
