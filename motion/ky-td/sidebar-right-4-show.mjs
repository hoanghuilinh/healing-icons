import { cauTam } from "../ky/sidebar-right-4-show.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Giật cần câu: tấm là con cá ghì đuôi mũi tên chúi xuống, rồi đuôi mũi tên hất mạnh lên, kéo tấm nhấc lên và xoè rộng gần gấp rưỡi sang trái, tấm quẫy nghiêng bên này rồi bên kia, cả hộp bị giật nhảy lên ngả về bên trái, rồi hộp và tấm rơi bịch về chỗ cũ",
  ...gon(cauTam(1040, {
    ten: { mui: "140S -.5, 170L -.5, 320O .55, 580L .55, 780S -.15, 920S 0", duoi: "140S -.6, 170L -.6, 330O 2, 595L 2, 765F 0", nghieng: "140S 9, 170L 9, 320O -16, 580L -14, 770S 4, 910S 0", cup: "170L 0, 310S -5, 580L -4, 760S 0" },
    tam: { tx: "140S .5, 185L .5, 355O -.35, 590L -.35, 750F 0", ty: "140S .9, 185L .9, 355O -.85, 590L -.85, 750F .7, 870S -.2, 970S 0", r: "140S 3, 185L 3, 320O -11, 460S 9, 600S -5, 750S 0" },
    rong: "185L 0, 355O 1.95, 590L 1.95, 750F 0", ca: { o: "2.3333 21.3333", ty: "140S .3, 185L .3, 395O -2.6, 440L -2.6, 620F 0, 680O .7, 800S 0", tx: "185L 0, 395O -2, 440L -2, 620S -.6, 800S 0", r: "140S 1.5, 185L 1.5, 395O -8, 440L -8, 620F 0, 690O 1, 800S 0" },
  })),
};
