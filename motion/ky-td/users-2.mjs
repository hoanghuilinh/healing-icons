import goc, { nga } from "../ky/users-2.mjs";
export default {
  y: "Trò ngã ngửa tin nhau: người trước nhón lên dang mình rồi đổ vật hẳn ra sau, người sau bị xô ngả lùi, khuỵu xuống đỡ trọn, hai người tựa nhau một nhịp, rồi người sau gồng sức hất bạn bay khỏi mặt đất chúi về phía trước, đáp xuống cả hai mới đứng thẳng lại",
  // Ngã 160 đến 420, người sau đỡ từ 330, cả hai cùng giữ 435 đến 500, người sau đẩy từ 500, người trước theo sau 22 ms.
  spec: nga(1000,
    [{ r: "130G -6, 160L -6, 365F 21, 435O 24, 522L 25, 668S -11, 700L -11, 840G 1.5, 930G 0", tx: "160L 0, 365F -1.2, 435O -1.4, 522L -1.4, 668S -.4, 700L -.4, 840G 0", ty: "130G -1.4, 160L -1.4, 365F 0, 535L 0, 668O -3, 700L -2.9, 805F 0", sy: "130G 1.08, 160L 1.08, 365F 1, 435O .94, 522L .93, 668S 1.08, 700L 1.05, 805F .94, 910G 1", sx: "435L 1.02, 522L 1.02, 668S .96, 700L .97, 805F 1.02, 910G 1" },
      { tx: "160L 0, 365F -.5, 445S .7, 522L .7, 668S -.3, 840G .1, 930G 0", ty: "130G -.3, 160L -.3, 365F 0, 522L .1, 668S -.5, 700L -.5, 805F .1, 910G 0" }],
    [{ r: "150G -4, 180L -4, 330S 0, 435S 17.5, 500L 18.5, 650S -11, 700L -11, 850G 1.5, 940G 0", tx: "330L 0, 435S 1, 500L 1, 650S 0", sy: "330L 1, 435S .87, 500L .84, 650S 1.1, 700L 1.1, 850G .98, 940G 1", sx: "330L 1, 435S 1.02, 500L 1.03, 650S .97, 700L .97, 850G 1" },
      { tx: "330L 0, 435S .5, 500L .5, 650S -.4, 850G 0", ty: "330L 0, 435S .1, 500L .1, 650S -.4, 850G 0" }]),
  ve: goc.ve,
};
