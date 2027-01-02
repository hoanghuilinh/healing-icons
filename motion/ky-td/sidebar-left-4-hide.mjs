import { uiTam } from "../ky/sidebar-left-4-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Ủi tấm: mũi tên lùi nhẹ rồi ủi chậm đều một mạch, dồn tấm sát vào mép trái, tấm hẹp dần theo mũi tới khi bẹp dí, bị ép nên cao vống lên, cả hộp bị ủi nghiêng sang trái, chịu một nhịp, rồi tấm phình to trở ra hất mũi tên bật lại, hộp ngả về, tấm xẹp về vừa chỗ",
  ...gon(uiTam(1000, {
    mui: "140S -.9, 175L -.9, 470G 2.5, 565L 2.5, 680G -1.4, 840S .2, 945S 0", duoi: "140S -.75, 180L -.75, 480G 2.1, 565L 2.1, 700G -1.2, 850S .2, 945S 0", cup: "175L 0, 320S 4, 470S -6, 565L -6, 680S 0",
    tam: "565L 0, 680S .8, 850S -.12, 945S 0", rong: "615L 0, 700S 1, 865S 0",
    ca: { tx: "340L 0, 520S -3.8, 570L -3.8, 755S .9, 910S 0", r: "340L 0, 520S -4, 570L -4, 755S 1.2, 910S 0" },
  })),
};
