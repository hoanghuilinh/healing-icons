import { boi, veUon, HINH, GOC } from "../ky/share-left-3.mjs";
const DUR = 1050, B = boi(DUR, {
  ca: {
    tx: "166.667S 3.2, 200L 3.2, 400S .4, 616.667S -3.2, 666.667L -3.2, 883.333S .4, 1000S 0", ty: "166.667S .6, 200L .6, 333.333S 2.2, 516.667S -2.4, 683.333S .8, 883.333S 0",
    r: "166.667S -8, 266.667S -13, 416.667S 10, 600S -12, 766.667S 6, 900S 0",
  },
  than: {
    lung: "166.667S 36, 250S 44, 433.333S -34, 616.667S 44, 783.333S 0", duoi: "166.667S -40, 216.667S -50, 366.667S 96, 533.333S -50, 683.333S 50, 833.333S 0",
  },
}, HINH, 1, 0.6, 0.4);
export default {
  y: "Con cá bơi thật: lùi lại một quãng rồi vẫy đuôi hai nhịp qua lại, cả mình uốn lượn hình chữ S chúi xuống rồi ngoi lên mà lướt hẳn sang trái, hết đà thì thả mình trôi về chỗ",
  spec: B.spec, ve: veUon(B.nac, HINH, GOC),
};
