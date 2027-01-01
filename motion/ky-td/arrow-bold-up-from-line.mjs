import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-up-from-line.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên nhún thử một nhịp trên vạch như trên tấm bạt lò xo, nhịp sau dậm lún sâu, vạch võng trũng xuống dưới khung rồi quật cong lên, mũi tên bay bổng ngả người trên không, vạch cũng nảy theo, rơi về nhún nhẹ rồi yên",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "130S -2, 245S 1.6, 395S -6.4, 420L -6.4, 530G 4.5, 590L 4.5, 760S -1.9, 900S 0", duoi: "130S -1.2, 245S 1.9, 395S -3.3, 420L -3.3, 530S 4.1, 570O 4.5, 595L 4.5, 760S -1.1, 900S 0",
      bep: "245L 0, 395S 1.1, 420L 1.1, 490O 0", xoe: "245L 0, 395S 1.1, 420L 1.1, 500O -.7, 595L -.7, 760S .5, 900S 0", cup: "130S -.4, 245S .7, 395S -.7, 420L -.7, 505S 1.5, 590L 1, 760S -.6, 900S 0",
      nghieng: "130S 3, 245S -5, 395S 0, 430L 0, 560O 13, 740S -3, 860S 0",
    }),
    ...vachCong(DUR, HINH, { di: "130S 0, 245S .5, 395S -2.2, 420L -2.2, 525S 2.3, 600L 2.3, 760S -.3, 900S 0", vong: "130S -.7, 245S .5, 395S -1.3, 420L -1.3, 525S 1.3, 600S -.4, 760S -.6, 860S .3, 940S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
