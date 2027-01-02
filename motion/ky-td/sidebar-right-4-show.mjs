import { cauTam } from "../ky/sidebar-right-4-show.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Giật cần câu: tấm là con cá ghì đuôi mũi tên chúi xuống, rồi đuôi mũi tên hất lên, kéo tấm nhấc khỏi chỗ, tấm ngả một cái rồi xoè rộng ra hai bên gần gấp rưỡi, cả hộp bị giật nhảy lên ngả về bên trái, rồi hộp và tấm rơi bịch về chỗ cũ",
  ...gon(cauTam(1040, {
    ten: { mui: "140S -.5, 170L -.5, 320O .6, 580L .6, 780S -.15, 920S 0", duoi: "140S -.3, 170L -.3, 330O 1.3, 595L 1.3, 765F 0", nghieng: "140S 4, 170L 4, 320O -8, 580L -8, 770S 2, 910S 0", cup: "170L 0, 310S -3, 580L -3, 760S 0" },
    tam: { tx: "185L 0, 355O 1, 590L 1, 750F 0", ty: "140S .4, 185L .4, 355O -.85, 590L -.85, 750F .5, 870S -.15, 970S 0", r: "140S 1.5, 185L 1.5, 310O -6, 500S 0" },
    rong: "185L 0, 355O 2.65, 590L 2.65, 750F 0", ca: { o: "2.3333 21.3333", ty: "140S .3, 185L .3, 395O -2.6, 440L -2.6, 620F 0, 680O .7, 800S 0", tx: "185L 0, 395O -2, 440L -2, 620S -.6, 800S 0", r: "140S 1.5, 185L 1.5, 395O -8, 440L -8, 620F 0, 690O 1, 800S 0" },
  })),
};
