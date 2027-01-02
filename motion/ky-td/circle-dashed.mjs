import { chop, VE } from "../ky/circle-dashed.mjs";
// Ngón tay ấn nút: cả máy lún xuống đúng lúc tám lá khép. Nhả nút ở khung 26: lá bật mở và máy giật nẩy lên, ngửa ra sau, rồi rơi về; lúc chạm đất hai lá dưới cùng bị dồn vào.
const day = (i) => (i === 3 || i === 4 ? 1 : 0);
export default {
  y: "Bấm máy thật mạnh: ngón tay ấn cả vòng lún xuống, tám lá khép xoáy vào giữa và đứng khít một nhịp, nhả nút thì lá bật toạch ra, cả máy giật nẩy lên ngửa về sau, rồi rơi phịch về chỗ, hai lá dưới cùng dồn lên một cái",
  spec: chop(1000, {
    goc: () => "8S -10, 10L -10, 19S 54, 21S 48, 25L 48, 32S -16, 42S 0, 46S -3, 53S 0",
    xa: (i) => `8S .3, 10L .3, 19S -3, 21S -2.7, 25L -2.7, 32O .9, 41S 0, 45O ${day(i) ? -1.1 : 0.3}, 54S 0`,
    root: {
      r: "8S 4, 10L 4, 20S 18, 25L 18, 33S -16, 36L -16, 42S 3, 49S -1, 57S 0",
      ty: "8S -.6, 10L -.6, 19S 3.2, 21S 2.8, 25L 2.8, 33O -3.5, 35L -3.5, 42F .8, 49S -.3, 56S 0",
      tx: "25L 0, 33O -1.3, 35L -1.3, 42S 0",
    },
    nen: "8S 1.02, 10L 1.02, 19S .44, 21S .48, 25L .48, 32O 1, 42L 1, 45S .96, 54S 1",
  }),
  ve: VE,
};
