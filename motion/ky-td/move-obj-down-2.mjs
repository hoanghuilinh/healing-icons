import goc, { banLoXo } from "../ky/move-obj-down-2.mjs";
export default {
  y: "Khung đứt là lò xo của khẩu súng đồ chơi: ô đặc ép ngược đáy khung cho lò xo nén thấp lùn, phình ngang, rồi bật bung bắn ô đặc rơi sâu xuống dưới khung cùng mũi tên, ô đập đất bẹp rồi nẩy lên, khung giật bay lên cao vì sức bật rồi rơi xuống ngồi lại",
  spec: banLoXo(1060, {
    o: "205S -4, 255L -4, 385F 4.6, 430L 4.9, 490L 4.9, 640O -.9, 790S .3, 910S 0", bep: "375L 0, 425O .12, 480L .1, 590S -.06, 770S 0",
    tren: "60L 0, 205S .4, 285L .4, 400O -4.6, 465L -4.6, 690F .5, 730O .8, 870S 0", duoi: "352L 0, 402O .6, 530S -3.3, 690F .4, 730O .3, 870S 0",
    ten: { mui: "205S -3.4, 255L -3.4, 385F 4.1, 425O 4.7, 500L 4.7, 730G -.5, 920G 0", duoi: "205S -3, 265L -3, 400F 5.6, 450O 7, 510L 7, 750G -.5, 930G 0", cup: "255L 0, 360S 10, 430O -3, 500L -3, 690G 0" },
  }),
  ve: goc.ve,
};
