import { spec } from "./_td.mjs";
import goc, { tenMan } from "../ky/desktop-arrow-down.mjs";
// Fill Duo: thân dài hơn lúc lấy đà để đuôi ló hẳn qua mép trên màn, không trùng mép.
const TEN = tenMan("180O -4.4, 220L -4.4, 350F 1, 430O 2.15, 465L 2.15, 610O -2.4, 640L -2.4, 745F .3, 800O .9, 920G 0", "180O 1.06, 220L 1.06, 335F 1.15, 430O .8, 465L .8, 610O 1.05, 745G 1, 800O .94, 920G 1", 13);
TEN.cuongd.sy = "180O 1.18, 310L 1.18, 430O .8, 465L .8, 610O 1.05, 745G 1, 800O .94, 920G 1";
export default {
  y: "Màn hình rướn cao cổ, mũi tên rút hẳn lên quá mép trên rồi lao thẳng xuống đập màn gật bẹp, đế chân xoè ra, rồi cả màn lẫn chân bật nảy khỏi mặt bàn, rơi xuống lún nhẹ và đứng yên",
  spec: spec(1000, {
    ...TEN,
    man: { o: "12 17", ty: "180O -1.6, 310L -1.6, 350F 0, 435O .78, 465L .78, 610O -2.8, 640L -2.8, 745F 0, 805O .6, 920G 0", sy: "180O 1.05, 340L 1.05, 435O .8, 465L .8, 610O 1.06, 745G 1, 805O .92, 920G 1", sx: "180O .98, 340L .98, 435O 1.05, 465L 1.05, 610O .97, 745G 1, 805O 1.03, 920G 1" },
    de: { o: "12 21", ty: "480L 0, 620O -1.8, 645L -1.8, 745F 0", sx: "180O .88, 335L .88, 435O 1.2, 465L 1.2, 610O .85, 745F 1, 805O 1.15, 920G 1", sy: "335L 1, 435O .8, 465L .8, 610O 1.1, 745G 1" },
    cot: { o: "12 20.3333", ty: "480L 0, 620O -1.8, 645L -1.8, 745F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
