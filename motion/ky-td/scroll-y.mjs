import { cuon, veCuon, bauDuc } from "../ky/scroll-x.mjs";
import { yoyo, TO } from "../ky/scroll-y.mjs";
const DUR = 1150;
const B = cuon(DUR, "y", {
  vong: yoyo(DUR, {
    y: "133.333S -2.6, 166.667L -2.6, 333.333F 6.9, 566.667L 6.9, 733.333O -6.9, 783.333L -6.9, 933.333S .6, 1066.667S 0",
    rong: "166.667L 0, 250S -1.75, 333.333S 0, 416.667S -1.75, 500S 0, 583.333S -1.75, 666.667S 0, 750S .3, 850S 0", cao: "166.667L 0, 333.333S -.3, 500S 0, 733.333S -.4, 850S 0",
    r: "166.667L 0, 250S 14, 333.333S 0, 416.667S -14, 500S 0, 583.333S 14, 666.667S 0",
  }),
  dau: { t: "133.333S -1.6, 166.667L -1.6, 266.667S 1, 533.333S 1, 666.667O -4.4, 783.333L -4.4, 933.333S .7, 1066.667S 0", gap: "133.333S -8, 166.667L -8, 266.667S 8, 533.333S 8, 666.667O -18, 783.333L -18, 933.333S 6, 1066.667S 0" },
  cuoi: { t: "250L 0, 333.333F 4.4, 566.667L 4.4, 700S -.9, 850S 0", gap: "250L 0, 333.333F -16, 566.667L -16, 700S 9, 850S 0" },
});
export default {
  y: "Yo-yo xoay mặt: bàn tay trên thả vòng rơi, vòng vừa rơi vừa lật mặt như đồng xu, đẩy mũi dưới văng xuống rồi ngủ xoay tít ở đáy, bàn tay giật mạnh, vòng vọt lên hất mũi trên tung khỏi đầu, rồi cả hai về chỗ",
  spec: B.spec, ve: veCuon("y", B.nac, TO, bauDuc),
};
