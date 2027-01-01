import { spec } from "./_td.mjs";
import goc, { HINH, gapVach } from "../ky/arrow-through-line-down.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên nhảy vọt lên trên, hai nửa vạch khép lại thành tấm ván dưới chân, ván trĩu dần vì nặng rồi sập, mũi tên rơi tuột xuyên qua quá đáy khung, hai nửa vạch gập thẳng đứng rồi bật ngược lên, lắc lệch nhịp nhau rồi nằm ngang",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "245S -16.8, 280L -16.8, 345S -12.2, 420S -11, 430L -11, 535F 3, 595O 5.8, 680L 5.8, 870S -.4, 1030S 0", duoi: "245S -5.6, 285L -5.6, 360S -4.2, 420S -3.6, 442L -3.6, 557F 2, 640O 7, 675L 6.8, 775S 2, 900S -.6, 1050S 0", cup: "25L 0, 105S 18, 150L 18, 215S 8.5, 300L 8.5, 385S 0, 445L 0, 495S 16, 570L 16, 650O -7, 820S 3, 960S 0",
    }),
    ...gapVach("110S -80, 215L -80, 320S 0, 335L 0, 430S 11, 443L 11, 541.667S 80, 605L 80, 775S -21, 940S 8, 1080S 0", "110S -80, 205L -80, 320S 0, 335L 0, 430S 9, 443L 9, 541.667S 78, 600L 78, 755S -38, 865S 18, 965S -7, 1065S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
