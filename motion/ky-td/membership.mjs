import goc, { lat } from "../ky/membership.mjs";
export default {
  y: "Thẻ hội viên xoay nghiêng ra sau quanh trục dọc, rồi quay phắt mặt lại, vung lên chìa to ra trước cho xem, ảnh và dòng tên trượt trễ trong thẻ, thẻ khựng một nhịp rồi về chỗ",
  spec: lat({
    goc: "110O 20, 300G -46, 330L -46, 540O 9, 610L 9, 780G 0", xien: 0.22, hep: 0.95,
    s: "110O .97, 300G .92, 335L .92, 530O 1.17, 610L 1.17, 780G 1", r: "110O 2, 300G -11, 335L -11, 540O 4, 610L 4, 780G 0", tx: "110O .3, 300G -4, 335L -4, 530O 2.2, 610L 2.2, 780G 0", ty: "110O .4, 300G 1, 335L 1, 530O -1.6, 610L -1.6, 780G 0",
    chi: { dau: "110O .3, 300G -.8, 350L -.8, 560O 1, 630L 1, 820G 0", vai: "110O .2, 300G -.1, 350L -.1, 560O .6, 630L .6, 820G 0", khe: "110O .3, 310G -.1, 360L -.1, 575O 1, 640L 1, 840G 0" },
  }),
  ve: goc.ve,
};
