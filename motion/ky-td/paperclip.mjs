import { spec } from "./_td.mjs";
import { net, mang, AN } from "../ky/_dung.mjs";
import goc from "../ky/paperclip.mjs";
import { roi } from "./_vien.mjs";
// Đoạn nối giữa vòng trên và hai vòng dưới, chỉ hiện lúc động: dây kẹp giãn dài ra mà không hở.
const CAU = "M14.3333 9.5V13.5M6.3333 9.5V13.5", CAUT = "M5.3333 9.5h2V13.5h-2zM13.3333 9.5h2V13.5h-2z";
const TREN = "105S .5, 205S -.8, 330S 0, 500L 0, 550O 1.7, 600S 1.5, 700S -.2, 860G 0";
export default {
  y: "Kẹp nhún xuống rồi vọt lên khỏi nóc, dây giãn dài ra, nghiêng đầu ngắm một nhịp, lao thẳng xuống xỏ thật sâu quá đáy khung làm các vòng dây dồn lại, lưỡi trong bật nhún, rồi trượt lên về chỗ",
  spec: spec(960, {
    root: { o: "12 12", ty: `105S 1, 295S -3.1, 380S -3.5, ${roi(380, 515, -3.5, 3.5)}, 575O 4.2, 620L 4.1, 780G -.4, 900G 0`, r: "105S 2.5, 300S -12, 385S -15, 515S 4, 620S 3, 780G -.8, 900G 0" },
    tren: { o: "12 12", ty: TREN },
    cau: { o: "12 12", ty: TREN, op: "0L 0, 1L 0, 2L 1, 935L 1, 936L 0" },
    ngoai: { o: "12 12", ty: "105S -.4, 205S 1.1, 330S 0, 500L 0, 550O .4, 620S .3, 780G -.25, 900G 0" },
    trong: { o: "12 12", ty: "105S -.3, 215S 1.3, 350S -.3, 500L -.3, 555O .8, 690S -.9, 800G .35, 910G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, /^outline/.test(s) ? net("cau", CAU, 1, AN).replace('linecap="round"', 'linecap="butt"') + h : s === "fill" ? mang("cau", CAUT, 1, AN) + h : h.replace("</g>", mang("cau", CAUT, 2, AN) + "</g>")])),
};
