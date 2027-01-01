import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-down-to-line.mjs";
import { nuaVong, theo } from "../ky/arrow-bold-left.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên như búa đóng cọc: ghé đầu sát xuống vạch, rút thân lên nện một nhát làm vạch lún một nấc, rồi nhấc bổng cả người ngả ra khỏi khung giáng nhát thứ hai, vạch lún hẳn xuống dưới, hai đầu vểnh lên, rồi cả hai nâng về chỗ",
  spec: spec(DUR, {
    ...nuaVong({
      ...theo(tenDam(DUR, HINH, {
        mui: "175S 1.25, 200L 1.25, 270F 3.55, 290L 3.55, 400S -1, 420L -1, 510F 6.5, 585L 6.5, 830S -.5, 950S 0", duoi: "175S -2.2, 200L -2.2, 270F 3.4, 295L 3.4, 400S -4.5, 420L -4.5, 515F 7.6, 585L 7.6, 830S -.5, 950S 0",
        bep: "200L 0, 270F .8, 290L .8, 380S 0, 420L 0, 510F 2, 585L 2, 760S 0", xoe: "175S -.6, 200L -.6, 270F .5, 400S -.6, 420L -.6, 510F 1.3, 585L 1.3, 780S 0", cup: "175S .6, 200L .6, 270F -.5, 400S .7, 420L .7, 510F -.9, 585L -.9, 780S 0",
      }), "ca", { o: "12 19", r: "270L 0, 400S 9, 420L 9, 510F 0, 660S -3, 800S 0" }),
      ...vachCong(DUR, HINH, { di: "235L 0, 270F .6, 477L .6, 510F 1.9, 585L 1.9, 820S -.5, 940S 0", vong: "235L 0, 270F .22, 330S 0, 477L 0, 510F .7, 585L .7, 720S -.4, 850S 0" }),
    }),
  }, { tron: true }),
  ve: goc.ve,
};
