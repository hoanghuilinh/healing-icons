import goc, { dapLoi } from "../ky/chat-bot.mjs";
export default {
  y: "Robot nhắm mắt vít cần ăng ten cong hẳn ra sau, rồi quất tới, mắt mở to, miệng há, bong bóng trả lời đang nghiêng nép bật vọt lên to quá cỡ, đầu máy ngả giật lại, cần rung mấy nhịp rồi yên",
  spec: dapLoi({
    ang: "180O -52, 225L -52, 375S 30, 398L 30, 520G -18, 650G 8, 780G 0",
    bong: { s: "190G .86, 345L .86, 480O 1.18, 525L 1.18, 670G .98, 800G 1", r: "190G -17, 345L -17, 480O 9, 525L 9, 670G -1, 800G 0", ty: "190G -.75, 345L -.75, 480O -1.1, 525L -1.1, 670G .2, 800G 0", tx: "190G .6, 345L .6, 480O .4, 525L .4, 670G 0" },
    than: { r: "190G 1.5, 240L 1.5, 440G -7, 510L -7, 680G 0, 810G 0", ty: "190G 1.6, 240L 1.6, 410G 1.4, 490L 1.4, 680G .2, 810G 0", sy: "190G .96, 240L .96, 410G .92, 490L .92, 680G 1, 810G 1" },
    mat: { sy: "110L 1, 190G .4, 290L .4, 380O 1.45, 520L 1.45, 700G 1", sx: "110L 1, 190G 1.35, 290L 1.35, 380O 1.3, 520L 1.3, 680G 1" },
    mieng: { sy: "190G .65, 320L .65, 430O 1.35, 530L 1.35, 710G 1" },
  }),
  ve: goc.ve,
};
