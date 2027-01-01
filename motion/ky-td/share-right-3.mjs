import { boi, veUon } from "../ky/share-left-3.mjs";
import { HINH, GOC } from "../ky/share-right-3.mjs";
const DUR = 1200, B = boi(DUR, {
  ca: {
    r: "133.333S 7, 316.667S -26, 383.333S -17, 450S -27, 600F 6, 766.667S 32, 800L 32, 950F -3, 1083.333S 0", ty: "133.333S 1, 316.667S -3.4, 383.333S -2.8, 450S -3.8, 600F .6, 766.667S 0, 800L 0, 950F 0", tx: "133.333S -.4, 316.667S -1.6, 450S -1.8, 600F .2, 766.667S 1.4, 800L 1.4, 966.667S 0",
  },
  than: { lung: "133.333S -16, 316.667S 14, 600S 0, 766.667S 16, 950S 0", duoi: "133.333S -20, 316.667S -26, 450L -26, 600S 0, 766.667S 46, 800L 46, 950F -18, 1050S 5, 1133.333S 0", co: "133.333S -.08, 316.667S .05, 600S -.04, 766.667S .1, 950S 0" },
}, HINH, -1, 0.5, 0.16);
export default {
  y: "Ngựa chứng: dựng đứng trên hai chân sau đạp đạp hai cái, rơi dộng chân trước xuống đất rồi chổng mông đá hậu hất đuôi lên trời, hả cơn thì thả chân sau xuống đứng yên",
  spec: B.spec, ve: veUon(B.nac, HINH, GOC, -1),
};
