import goc, { can } from "../ky/arrows-to-line-y.mjs";
export default {
  y: "Tên trên dập xuống trước làm vạch tụt xuống, tên dưới phóng lên đỡ và ép ngược lại, vạch kẹt giữa bị cán dài văng ra hai bên, rồi hai tên nhả bật xa, vạch co phắt lại và nảy về giữa",
  spec: can(1000,
    { mui: "160S -3.6, 185L -3.6, 295F .78, 338L .78, 420O 2.4, 455L 2.4, 560S .7, 610L .7, 735O -4.2, 870G .4, 980G 0", duoi: "160S -3.6, 185L -3.6, 295F .78, 338O 2.1, 420O 3.7, 455L 3.7, 560S 2.1, 610L 2.1, 735O -4.2, 870G .4, 980G 0", xoe: "160S 3, 185L 3, 295F -8, 338O 8, 420L 8, 455L 8, 560L 8, 610L 8, 735O -8, 870G 2, 980G 0" },
    { mui: "160S -3.6, 350L -3.6, 455F -1, 560S .7, 610L .7, 735O -4.2, 875G .4, 980G 0", duoi: "160S -3.6, 350L -3.6, 455F -1, 560S 2.1, 610L 2.1, 735O -4.2, 875G .4, 980G 0", xoe: "160S 3, 350L 3, 455F -8, 560S 8, 610L 8, 735O -8, 875G 2, 980G 0" },
    "475L 0, 605O 5.4, 630L 5.4, 765S -2.6, 875S .7, 980S 0", { ty: "338L 0, 420O 1.65, 455L 1.65, 560S 0, 615L 0, 735S -1, 865S .25, 980S 0" }),
  ve: goc.ve,
};
