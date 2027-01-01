import { spec } from "./_td.mjs";
import goc, { haMieng } from "../ky/folder-2.mjs";
const DUR = 1050;
export default {
  y: "Miệng bìa hằn lên, tấm bìa thụp xuống lấy đà rồi há toang hết cỡ như hàm cá sấu, ngửa hẳn ra sau, khựng một nhịp rồi vừa đớp phập vừa nhảy chồm khỏi đất, nghiêng sang phải giữa không trung, rơi phịch xuống bẹp một cái",
  spec: spec(DUR, haMieng(DUR, {
    ha: "170L 0, 360O 23, 490G 21, 566.667F 0", thap: "170L 1, 360O .8, 490L .8, 566.667F 1", tu: 150, toi: 566.7,
    ca: { r: "155S 5, 185L 5, 370O -9, 490L -9, 566.667F 0, 690O 13, 710L 13, 830F 0", tx: "185L 0, 370O .8, 490L .8, 690S .6, 860G 0", ty: "155S .6, 185L .6, 370O .6, 490L .6, 566.667F -1, 680O -3.4, 830F 0", sy: "155S .86, 185L .86, 340O 1, 830L 1, 885O .85, 975G 1.03, 1035G 1", sx: "155S 1.03, 185L 1.03, 340O 1, 830L 1, 885O 1.06, 975G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
