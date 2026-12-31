import { spec } from "./_td.mjs";
import goc from "../ky/inbox-stack.mjs";
export default {
  y: "Hai tờ giấy tung lên cao chao nghiêng ngược nhau, tờ dưới rơi phẳng xuống khay, tờ trên đập theo làm cả chồng nén sát, khay bẹp lún sâu, rồi tất cả bật nhảy khỏi mặt đất, giấy xoè ra trên không và rơi về chỗ",
  spec: spec(1060, {
    t1: { o: "12 7.6667", ty: "190S -2.2, 245L -2.2, 375F 1.2, 410O 2.2, 440L 2.3, 545O 6.6, 580L 6.6, 735G -2.3, 760L -2.3, 890F .4, 1000G 0", r: "190S -10, 245L -10, 375F 0, 600L 0, 735G 4, 770L 4, 890F 0" },
    t2: { o: "12 3.6667", ty: "200S -3.1, 245L -3.1, 440F 3.6, 545O 7.8, 580L 7.8, 745G -3.6, 775L -3.6, 910F .5, 1010G 0", r: "200S 17, 245L 17, 440F 0, 600L 0, 745G -9, 780L -9, 910F 0" },
    khay: { o: "12 20", ty: "368L 0, 410O .6, 440L .6, 545O 3.6, 580L 3.6, 725G -1.7, 755L -1.7, 870F .4, 930O .7, 1030G 0", sy: "368L 1, 410O .95, 440L .95, 545O .81, 580L .81, 725G 1.07, 870F 1, 930O .92, 1030G 1", sx: "368L 1, 410O 1.02, 440L 1.02, 545O 1.07, 580L 1.07, 725G .97, 870F 1, 930O 1.03, 1030G 1" },
    mieng: { o: "12 13.3333", up: "khay", ty: "368L 0, 415O .8, 440L .8, 550O 1.8, 585L 1.8, 715G -1.3, 760L -1.3, 940G .7, 1040G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
