import { xoVan } from "../ky/sidebar-left-5-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Xô tấm ván: mũi V nhích lên lấy đà rồi húc một phát vào nửa trên của vạch và dội ngay ra xa, vạch đổ nghiêng tựa đầu vào mép trái còn chân đứng yên, cú đổ đẩy cả hộp trượt sang trái, khoang trái hẹp lại, nghỉ một nhịp rồi vạch tự bật dậy quá đà một chút, hộp và mũi V trôi về chỗ",
  ...gon(xoVan(1000, {
    dau: "222L 0, 302F -2.1, 350S -1.6, 400S -2.1, 610L -2.1, 770G .8, 880S -.2, 970S 0", chan: "0L 0, 1000L 0",
    mui: { tx: "135S 1.2, 155L 1.2, 238F -2.6, 260L -2.6, 375O 2.4, 600L 2.4, 800G -.4, 940S 0", ty: "135S -2, 265L -2, 375S 0", cup: "155L 0, 222F 6, 260O -9, 375S 0" },
    ca: { tx: "285L 0, 425O -2.3, 600L -2.3, 790S .5, 930S 0" },
  })),
};
