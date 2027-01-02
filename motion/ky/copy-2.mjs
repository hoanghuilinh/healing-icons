import { spec } from "./_dung.mjs";
import { to, chong } from "./clone.mjs";
export default {
  y: "Lau bảng: tờ trước chà ngang qua lại trên tờ sau như tay cầm giẻ, tờ sau bị ma sát lôi theo trễ một nhịp, tới lượt hai thì tuột tay trượt nghiêng đi rồi cả hai nằm ngay lại",
  spec: spec(950, {
    truoc: { o: "14 14", tx: "110S 1.1, 265S -4, 285L -4, 430S 1.1, 445L 1.1, 600S -4, 625L -4, 790S .4, 900G 0", r: "110S 2, 265S -4, 285L -4, 400S 3, 430S 2, 445L 2, 600S -4, 625L -4, 790G 0", ty: "110L 0, 190S 1, 265S 0, 285L 0, 350S -1, 430S 0, 520S 1, 600S 0" },
    sau: { o: "10 10", tx: "300L 0, 490S 3.2, 620L 3.2, 760S -.5, 900G 0", ty: "300L 0, 490S -.6, 650S -1.2, 700L -1.2, 820F 0, 870O -.15, 930G 0", r: "300L 0, 430S 3, 540S 0, 560L 0, 660S 8, 700L 8, 830F -1, 910G 0" },
  }),
  ve: chong([to("truoc", 6.3333, 7.6667, 15.3333, 12.6667), to("sau", 2.3333, 3.6667, 15.3333, 12.6667)], { mau: [1, 0.4] }),
};
