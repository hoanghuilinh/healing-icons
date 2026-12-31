import { spec } from "./_td.mjs";
import goc from "../ky/user-lock.mjs";
export default {
  y: "Khoá nhún rồi bật lên, càng mở toang, khoá rơi sập mạnh xuống bấm lại, người giật nảy vai rụt cổ rồi thở ra",
  spec: spec(1000, {
    khoa: { o: "18.3333 22.6667", ty: "140O 0, 360O -4.2, 430G -4, 580F 0", tx: "140G 0, 360O 1.8, 580F 0", r: "140G 0, 360O 11, 430G 10, 580F 0", sy: "140O .82, 300O 1.05, 430G 1, 580L 1, 650O .82, 810P 1", sx: "140O 1.06, 300O .97, 430G 1, 580L 1, 650O 1.07, 810P 1" },
    cang: { o: "20.3333 17", up: "khoa", r: "130G 0, 340P 48, 450G 45, 580F 0", ty: "130G 0, 320O -.9, 450G -.9, 580F 0" },
    vai: { o: "12 22.6667", sy: "580L 1, 680O 1.14, 720G 1.14, 860G .97, 960G 1", r: "580L 0, 680O -8, 720G -8, 860G 1.5, 960G 0", tx: "580L 0, 680O -1.8, 720G -1.8, 860G .2, 960G 0" },
    dau: { o: "12 6", tx: "580L 0, 680O -4, 720G -4, 860G .6, 960G 0", ty: "580L 0, 680O 1.2, 720G 1.2, 860G -.6, 960G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
