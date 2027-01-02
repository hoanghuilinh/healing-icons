import { phao, VE } from "../ky/screen-sharing.mjs";
const DUR = 1100, CANH = "166.667S .55, 216.667L .55, 350O 1";
export default {
  y: "Mũi tên thụt sâu vào giữa màn rồi bắn vọt ra khỏi góc trống, sức giật làm cả máy bật ngửa nhổng chân đế lên, chênh vênh trên mép phải, rồi đổ sầm về đứng nẩy thêm một cái",
  spec: phao(DUR, {
    man: { r: "166.667S -8, 216.667L -8, 350O 1, 566.667L 1, 666.667S -4, 783.333S 1.2, 900S 0" },
    de: { r: "216.667L 0, 400O 13, 483.333S 12.5, 633.333F 0, 708.333O 2.5, 783.333F 0" },
    ten: { mui: "166.667S 5.4, 216.667L 5.4, 366.667O -3.7, 500L -3.7, 683.333S .6, 833.333S 0", duoi: "166.667S 2.8, 233.333L 2.8, 400O -2.4, 500L -2.4, 683.333S .7, 833.333S 0", canh: CANH },
    tenDuo: { mui: "166.667S 4.8, 216.667L 4.8, 366.667O -5.6, 500L -5.6, 683.333S .6, 833.333S 0", duoi: "166.667S 2, 233.333L 2, 400O -3.4, 500L -3.4, 683.333S .6, 833.333S 0", canh: CANH },
  }),
  ve: VE,
};
