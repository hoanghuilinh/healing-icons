import { boi, veUon, HINH, GOC } from "../ky/share-left-3.mjs";
const DUR = 1200, B = boi(DUR, {
  ca: {
    tx: "183.333S 3.2, 233.333L 3.2, 450S .4, 700S -3.2, 766.667L -3.2, 1016.667S .4, 1150S 0", ty: "183.333S .6, 233.333L .6, 383.333S 2.2, 583.333S -2.4, 783.333S .8, 1000S 0",
    r: "183.333S -8, 300S -13, 483.333S 10, 683.333S -12, 866.667S 6, 1033.333S 0",
  },
  than: {
    lung: "183.333S 30, 333.333S 44, 516.667S -34, 716.667S 36, 883.333S -10, 1050S 0", duoi: "183.333S -20, 250S -50, 416.667S 96, 600S -62, 783.333S 60, 950S -16, 1100S 0",
  },
}, HINH, 1, 0.6, 0.18);
export default {
  y: "Con cá bơi thật: lùi lại một quãng rồi vẫy đuôi hai nhịp qua lại, cả mình uốn lượn hình chữ S chúi xuống rồi ngoi lên mà lướt hẳn sang trái, hết đà thì thả mình trôi về chỗ",
  spec: B.spec, ve: veUon(B.nac, HINH, GOC),
};
