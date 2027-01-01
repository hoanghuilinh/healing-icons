import { chongTay, veChong } from "../ky/resize-x.mjs";
const DUR = 1050, B = chongTay(DUR, {
  vach: { r: "183.333S 13, 233.333L 13, 383.333O -16, 450L -16, 583.333S 5, 733.333S -2, 883.333S 0", tx: "233.333L 0, 383.333O -.8, 450L -.8, 616.667S .2, 766.667S 0",
    cong: "66.667L 0, 183.333S -.6, 233.333L -.6, 383.333O 2.3, 450L 2.3, 583.333S -.7, 733.333S 0" },
  mui: { tx: "50L 0, 183.333S 2.1, 248L 2.1, 390.333O -4.4, 450L -4.4, 583.333S 1.1, 766.667S -.2, 900S 0" }, gap: "50L 0, 183.333S -20, 233.333L -20, 366.667O 17, 450L 17, 616.667S -7, 766.667S 2, 900S 0",
}, 0.3);
export default {
  y: "Hai vách đổ chụm nóc vào nhau đè hai khuỷu tay bẹt ra, người trong khe duỗi phắt hai tay thúc hai vách ngã ngửa ra ngoài như xô đổ hai cánh cổng, vách lắc lư trên chân rồi đứng thẳng lại",
  spec: B.spec, ve: veChong(B.nac),
};
