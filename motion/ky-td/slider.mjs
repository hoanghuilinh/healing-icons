import { mangNghieng } from "../ky/slider.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Lăn theo dốc: hai thanh nghiêng trước, thanh trên chúc đầu trái, thanh dưới chúc đầu phải, hai núm theo dốc lăn nhanh dần qua mặt nhau sang đầu kia, đà lăn lôi cả thanh trượt dài ra hai phía, khựng lại một nhịp, rồi thanh lật dốc ngược lại, rút về, hai núm lăn về chỗ cũ, thanh bập bênh nhẹ rồi nằm ngang",
  ...gon(mangNghieng(1060, {
    tren: { r: "120S 3, 135L 3, 255S -10, 510L -10, 640S 8, 755L 8, 900S -2, 1010S 0", ty: "155L 0, 270S -.45, 430L -.45, 510S 0, 615L 0, 680S -.45, 790L -.45, 900S 0", tx: "300L 0, 470S -5.2, 540L -5.2, 740S .5, 880S 0" },
    duoi: { r: "130S -3, 150L -3, 270S 10, 530L 10, 660S -8, 775L -8, 920S 2, 1025S 0", ty: "155L 0, 270S .45, 430L .45, 510S 0, 615L 0, 680S .45, 790L .45, 900S 0", tx: "315L 0, 485S 5.2, 560L 5.2, 760S -.5, 895S 0" },
    a: "120S 1, 190L 1, 243L .31, 295L -1.75, 348L -5.19, 400L -10, 590L -10, 635L -9.4, 680L -7.5, 725L -4.4, 770L -.9, 805O .35, 910S 0", b: "130S -1, 205L -1, 258L -.31, 310L 1.75, 363L 5.19, 415L 10, 610L 10, 655L 9.4, 700L 7.5, 745L 4.4, 790L .9, 825O -.35, 930S 0",
  })),
};
