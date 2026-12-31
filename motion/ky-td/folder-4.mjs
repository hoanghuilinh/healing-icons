import { spec } from "./_td.mjs";
import goc, { nga4 } from "../ky/folder-4.mjs";
const DUR = 1120;
export default {
  y: "Bìa nhún xuống lấy đà rồi bật khỏi mặt bàn, mặt trước bung ngả về phía người xem ngay trên không, rồi khép phập kéo cả bìa chúi xuống đập hai chân, nảy lên một nhịp nhỏ rồi đứng yên",
  spec: spec(DUR, {
    root: { o: "12 22", ty: "165O 0, 205L 0, 400O -3.2, 540L -3, 690P 0, 800O -1.2, 905P 0", sy: "165O .86, 205L .86, 330O 1.04, 430G 1, 580L 1, 680L 1.04, 735O .84, 830G 1.03, 905L 1, 955O .96, 1045G 1", sx: "165O 1.04, 205L 1.04, 330O .99, 430G 1, 680L .99, 735O 1.05, 830G .99, 905L 1, 955O 1.01, 1045G 1" },
    ...nga4(DUR, { cao: "165O 9.8, 205L 9.8, 420F 16.2, 490O 15.2, 560G 15.8, 675F 9.8, 790O 11.4, 900F 10.1, 985G 10.3333", xoe: "165O -.9, 205L -.9, 420F 2.2, 560L 2.2, 675F -.6, 790O .2, 900F -.1, 985G 0", lui: "165O 1.04, 205L 1.04, 430G .92, 560L .92, 670F 1.06, 800G .99, 900G 1" }),
  }, { tron: true }),
  ve: goc.ve,
};
