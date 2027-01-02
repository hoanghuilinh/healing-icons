import { sofaGiuong } from "../ky/sidebar-left-4-show.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Sofa giường kéo ra hai nấc: tấm nén hẹp lại, bung nấc đầu thúc vào đuôi mũi tên, hộp xê một chút, khựng, rồi bung nấc hai rộng gần gấp đôi, dồn mũi tên ngắn lại và ép sát vách phải, cả hộp bị xô trượt hẳn sang phải, giữ một nhịp rồi tấm gập về, mũi tên duỗi ra, hộp về chỗ",
  ...gon(sofaGiuong(1020, {
    phai: "135S -1.1, 160L -1.1, 250O 1.1, 345S .7, 360L .7, 460G 2.7, 635L 2.7, 805G -.4, 940S 0", trai: "360L 0, 460G -1.2, 635L -1.2, 805G .25, 940S 0",
    mui: "210L 0, 280O .35, 370L .35, 470G .7, 645L .7, 825G -.9, 970S 0", duoi: "645L 2.32, 825G -.6, 970S 0", cup: "210L 0, 265S -4, 365S 0, 470O -9, 645L -9, 815S 0",
    ca: { tx: "220L 0, 310O 1, 375S .8, 405L .8, 540O 4.7, 640L 4.7, 830G -.7, 975S 0" },
  })),
};
