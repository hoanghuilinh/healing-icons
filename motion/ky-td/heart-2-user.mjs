import { spec } from "./_td.mjs";
import goc, { omTim } from "../ky/heart-2-user.mjs";
const DUR = 980;
export default {
  y: "Người rụt vai cúi thấp, tim nhún xuống theo, người vươn phắt lên cao thì tim nở lớn vòng qua đầu và ngả hẳn về phía người ấp lấy, siết một nhịp rồi buông về chỗ",
  spec: spec(DUR, omTim(DUR,
    { sx: "185O .94, 240L .94, 435O 1.1, 530G 1.02, 635G 1.08, 820G .985, 930G 1", sy: "185O .87, 240L .87, 435O 1.2, 530G 1.08, 635G 1.16, 820G .98, 930G 1", r: "185O -7, 240L -7, 435O 13, 635L 13, 820G -2, 930G 0" },
    { ty: "185O 2, 230L 2, 405G -2.6, 625L -2.6, 810G .25, 920G 0", tx: "185O .5, 230L .5, 405G -.3, 625L -.3, 810G 0" },
    { sy: "185O .94, 230L .94, 405G 1.12, 625L 1.12, 810G .98, 920G 1", sx: "185O 1.02, 230L 1.02, 405G .96, 625L .96, 810G 1", ty: "185O .3, 230L .3, 405G -.6, 625L -.6, 810G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
