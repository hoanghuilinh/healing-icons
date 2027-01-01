import { quatCheo, veCheo } from "../ky/share-left-4.mjs";
const DUR = 1250, B = quatCheo(DUR, {
  cheo: {
    x: "200S -.6, 400S 3, 466.667L 3, 650S -2.4, 733.333L -2.4, 950S .5, 1100S 0", y: "200S -3, 400S -3.4, 466.667L -3.4, 650S 1.7, 733.333L 1.7, 950S 0",
    nga: "200S 6, 400S 17, 466.667L 17, 650S -16, 733.333L -16, 950S 4, 1100S 0", cuon: "200S -4, 400S -2, 466.667L -2, 650S -6, 733.333L -6, 950S -4, 1100S 0", ru: "200S -4, 400S -8, 466.667L -8, 583.333S 16, 733.333L 12, 950S -6, 1100S 0",
  },
  thuyen: { tx: "200S -1, 450S -.4, 516.667L -.4, 750S 3.2, 950S .6, 1116.667S 0", r: "200S -11, 400S 13, 466.667L 13, 633.333F -3, 783.333S 9, 950S -4, 1083.333S 1.5, 1166.667S 0", ty: "200S -1, 400S -2.6, 466.667L -2.6, 633.333F .8, 783.333S -.6, 950S .4, 1083.333S 0" },
}, 0.38, 0.12);
export default {
  y: "Gặp sóng lớn: thuyền chúi xuống rồi bị sóng nâng bổng chổng mũi lên, mái chèo giơ cao chờ, thuyền đổ ập xuống lưng sóng thì mái chèo quạt một nhát dài sang trái, thuyền vọt trượt hẳn sang phải rồi lắc lư trôi về",
  spec: B.spec, ve: veCheo(B.nac),
};
