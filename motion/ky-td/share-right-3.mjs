import { boi, veUon } from "../ky/share-left-3.mjs";
import { HINH, GOC } from "../ky/share-right-3.mjs";
const DUR = 1200, B = boi(DUR, {
  ca: {
    r: "116.667S 7, 266.667S -28, 366.667S -6, 466.667S -30, 600F 6, 750S 40, 800L 40, 950F -3, 1083.333S 0", ty: "116.667S 1, 266.667S -3.4, 366.667S -1, 466.667S -4.2, 600F .6, 750S -2.4, 800L -2.4, 950F 0", tx: "116.667S -.4, 266.667S -1.8, 366.667S -.8, 466.667S -2, 600F .2, 750S 2, 800L 2, 966.667S 0",
  },
  than: { lung: "133.333S -16, 266.667S 14, 600S 0, 750S 16, 950S 0", duoi: "133.333S -20, 266.667S -26, 466.667L -26, 600S -20, 750S 62, 800L 62, 950F -18, 1050S 5, 1133.333S 0", co: "133.333S -.08, 266.667S .05, 600S -.06, 750S .1, 950S 0" },
}, HINH, -1, 0.5, 0.16);
export default {
  y: "Ngựa chứng: dựng đứng trên hai chân sau đạp đạp hai cái, rơi dộng chân trước xuống đất rồi chổng mông đá hậu hất đuôi lên trời, hả cơn thì thả chân sau xuống đứng yên",
  spec: B.spec, ve: veUon(B.nac, HINH, GOC, -1),
};
