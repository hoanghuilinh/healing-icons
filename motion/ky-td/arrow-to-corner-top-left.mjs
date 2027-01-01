import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-to-corner-top-left.mjs";
import { tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1250;
// Lúc giằng co: mui = di + 5,2.
export default {
  y: "Mũi tên và góc khung giằng co: mũi tên ấn góc lùi một đoạn, góc gồng đẩy trả lại, mũi tên dồn sức ấn lút góc ra ngoài khung, hai cạnh góc oằn mở, rồi góc bật mạnh hất mũi tên văng ra xa, cả hai trượt về chỗ",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    tam: 7,
    ten: { mui: "110S -2.4, 130L -2.4, 245G 5.2, 360S 7.4, 480S 3.7, 660S 10.5, 712L 10.5, 820F 1.2, 930O -3.2, 980L -3.2, 1130S .4, 1220S 0", duoi: "110S -1, 135L -1, 265G 4.4, 360S 8.4, 480S 4, 660S 12.7, 720L 12.7, 835F 2.4, 950O -4, 990L -4, 1140S .4, 1220S 0", cup: "360L 0, 480S 4, 660S -4, 715L -4, 830F 10, 1000S 0", nghieng: "820L 0, 930O 6, 980L 6, 1130S 0" },
    goc: { di: "253L 0, 360S 2.2, 472S -.9, 660S 5.4, 700L 5.4, 820F -3, 950S 1, 1080S -.3, 1180S 0", khep: "253L 0, 360S -6, 472S 4, 660S -11, 705L -11, 820F 9, 950S -4, 1080S 1, 1180S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
