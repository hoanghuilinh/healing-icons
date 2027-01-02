import { spec } from "./_td.mjs";
import goc from "../ky/cloud-upload.mjs";
const DUR = 1080;
// Mũi tên đi theo mây (up) nên mây nghiêng bao nhiêu mũi tên nghiêng bấy nhiêu, không bao giờ xuyên nóc. Gốc nghiêng là tâm vòm mây.
const SY = "180S .92, 205L .92, 365F 1.05, 520S 1";
export default {
  y: "Mũi tên tụt xuống lấy đà rồi đâm thẳng lên húc vào vòm mây, mây bật nghiêng bay vọt qua nóc khung mang mũi tên theo, rồi bồng bềnh chao sang bên kia mà hạ về",
  spec: spec(DUR, {
    may: { o: "12 9.6667", ty: "360L 0, 540O -5.6, 590S -5.5, 800S -1.4, 930S .4, 1040S 0", tx: "360L 0, 540O 1.6, 800S -1.5, 1040S 0", r: "360L 0, 540O 11, 800S -6, 950S 1.5, 1050S 0" },
    ten: { o: "12 19", up: "may", ty: "180S 1.6, 205L 1.6, 365F -3.5, 410O -3.6, 640S .9, 860S -.3, 1000S 0", sy: SY },
    tent: { o: "12 16.6667", up: "may", ty: "180S 1.4, 205L 1.4, 365F -3.2, 410O -3.3, 640S .8, 860S -.3, 1000S 0", sy: SY },
  }),
  ve: goc.ve,
};
