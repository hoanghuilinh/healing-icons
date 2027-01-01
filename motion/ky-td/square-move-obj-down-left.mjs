import { truotRay } from "../ky/square-move-obj-down-left.mjs";
export default {
  y: "Cục thạch trên ray chéo: ô nép chặt vào góc phòng, mũi tên phóng trước tới góc dưới trái, mép trước của ô bị giằng dài theo, mép sau dính góc rồi mới tuột, cả ô trượt ào xuống dồn vào đuôi mũi tên, căn phòng bị tông văng xuống chúi hẳn một góc, rồi ô bật về dập lại góc cũ làm phòng ngả ngược lên",
  ...truotRay(1000, {
    truoc: "160S -.9, 205L -.9, 355O 3.1, 490L 3.1, 700S -.6, 840S 0", sau: "265L 0, 415O 2.75, 475L 2.75, 640F 0",
    ten: { mui: "160S -1, 185L -1, 300O 1.9, 490L 1.9, 715S -.4, 870S 0", duoi: "160S -.6, 195L -.6, 355O 2.2, 480L 2.2, 715S -.4, 870S 0", cup: "185L 0, 300O 4, 490L 4, 715S 0" },
    h: { tx: "325L 0, 455O -4.4, 510L -4.4, 645S -.6, 750S 1.3, 900S 0", ty: "325L 0, 455O 4.4, 510L 4.4, 645S .6, 750S -1.2, 900S 0", r: "325L 0, 455O -11, 510L -11, 645S 0, 750S 4, 900S 0" }, nac: [0.55, 0.5],
  }),
};
